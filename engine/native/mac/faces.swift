// Face positions through a video, using Apple's built-in Vision face detector.
// Prints one JSON line per sampled frame: {"t":1.5,"faces":[[x,y,w,h],...]}, normalised 0-1,
// origin top-left. Usage: faces <video> [samples-per-second]
import AVFoundation
import Foundation
import Vision

func fail(_ msg: String) -> Never {
  FileHandle.standardError.write((msg + "\n").data(using: .utf8)!)
  exit(1)
}

let args = CommandLine.arguments
guard args.count >= 2 else { fail("usage: faces <video> [samples-per-second]") }
let rate = args.count > 2 ? (Double(args[2]) ?? 2) : 2

let asset = AVURLAsset(url: URL(fileURLWithPath: args[1]))
guard let track = asset.tracks(withMediaType: .video).first else { fail("no video track") }
let reader: AVAssetReader
do { reader = try AVAssetReader(asset: asset) } catch { fail("cannot read video: \(error)") }
let output = AVAssetReaderTrackOutput(
  track: track,
  outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarFullRange])
output.alwaysCopiesSampleData = false
reader.add(output)
guard reader.startReading() else { fail("cannot start reading") }

// Respect the clip's rotation so boxes match what the viewer sees.
let t = track.preferredTransform
let angle = atan2(t.b, t.a)
let orientation: CGImagePropertyOrientation =
  abs(angle - .pi / 2) < 0.1 ? .right : abs(angle + .pi / 2) < 0.1 ? .left : abs(abs(angle) - .pi) < 0.1 ? .down : .up

var next = 0.0
while let sample = output.copyNextSampleBuffer() {
  let time = CMSampleBufferGetPresentationTimeStamp(sample).seconds
  if time + 1e-6 < next { continue }
  next = time + 1.0 / rate
  guard let pb = CMSampleBufferGetImageBuffer(sample) else { continue }
  autoreleasepool {
    let req = VNDetectFaceRectanglesRequest()
    try? VNImageRequestHandler(cvPixelBuffer: pb, orientation: orientation, options: [:]).perform([req])
    let boxes = (req.results ?? []).map { f -> String in
      let b = f.boundingBox
      return String(format: "[%.4f,%.4f,%.4f,%.4f]", b.minX, 1 - b.maxY, b.width, b.height)
    }
    print(String(format: "{\"t\":%.3f,\"faces\":[%@]}", time, boxes.joined(separator: ",")))
  }
}
