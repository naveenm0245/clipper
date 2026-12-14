// Person mask for every frame of a video, using Apple's built-in Vision model.
// Writes raw 8-bit masks (width x height, top row first) to stdout, one per frame.
// Usage: segment <video> <width> <height> [fast|balanced|accurate]
import AVFoundation
import CoreImage
import Foundation
import Vision

func fail(_ msg: String) -> Never {
  FileHandle.standardError.write((msg + "\n").data(using: .utf8)!)
  exit(1)
}

let args = CommandLine.arguments
guard args.count >= 4, let W = Int(args[2]), let H = Int(args[3]) else {
  fail("usage: segment <video> <width> <height> [fast|balanced|accurate]")
}
let quality = args.count > 4 ? args[4] : "accurate"

let asset = AVURLAsset(url: URL(fileURLWithPath: args[1]))
guard let track = asset.tracks(withMediaType: .video).first else { fail("no video track") }
let reader: AVAssetReader
do { reader = try AVAssetReader(asset: asset) } catch { fail("cannot read video: \(error)") }
let output = AVAssetReaderTrackOutput(
  track: track,
  outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA])
output.alwaysCopiesSampleData = false
reader.add(output)
guard reader.startReading() else { fail("cannot start reading: \(String(describing: reader.error))") }

let request = VNGeneratePersonSegmentationRequest()
request.qualityLevel = quality == "fast" ? .fast : quality == "balanced" ? .balanced : .accurate
request.outputPixelFormat = kCVPixelFormatType_OneComponent8

let ci = CIContext(options: [.workingColorSpace: NSNull(), .outputColorSpace: NSNull()])
let n = W * H
var cur = [UInt8](repeating: 0, count: n)
var prev = [UInt8](repeating: 0, count: n)
var first = true
let out = FileHandle.standardOutput
var frames = 0

while let sample = output.copyNextSampleBuffer() {
  guard let pb = CMSampleBufferGetImageBuffer(sample) else { continue }
  autoreleasepool {
    let handler = VNImageRequestHandler(cvPixelBuffer: pb, orientation: .up, options: [:])
    var ok = false
    if (try? handler.perform([request])) != nil, let mask = request.results?.first?.pixelBuffer {
      let img = CIImage(cvPixelBuffer: mask)
      let scaled = img.transformed(
        by: CGAffineTransform(scaleX: CGFloat(W) / img.extent.width, y: CGFloat(H) / img.extent.height))
      cur.withUnsafeMutableBytes { p in
        ci.render(scaled, toBitmap: p.baseAddress!, rowBytes: W,
                  bounds: CGRect(x: 0, y: 0, width: W, height: H), format: .L8, colorSpace: nil)
      }
      ok = true
    }
    if !ok { cur = first ? [UInt8](repeating: 0, count: n) : prev }
    // Light temporal smoothing: the model flickers a little between frames.
    if !first {
      for i in 0..<n { cur[i] = UInt8((Int(cur[i]) * 7 + Int(prev[i]) * 3) / 10) }
    }
    first = false
    swap(&cur, &prev)
    out.write(Data(prev))
    frames += 1
  }
}
if reader.status == .failed { fail("reading failed: \(String(describing: reader.error))") }
FileHandle.standardError.write("segmented \(frames) frames\n".data(using: .utf8)!)
