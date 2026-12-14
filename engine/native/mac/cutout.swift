// Lifts the main subject out of a still image (Apple Vision's foreground instance mask, the same
// as long-pressing a photo on iPhone) and writes a PNG with a transparent background, cropped to
// the subject. Usage: cutout <in-image> <out.png>
import CoreImage
import Foundation
import ImageIO
import UniformTypeIdentifiers
import Vision

func fail(_ msg: String) -> Never {
  FileHandle.standardError.write((msg + "\n").data(using: .utf8)!)
  exit(1)
}

let args = CommandLine.arguments
guard args.count >= 3 else { fail("usage: cutout <in-image> <out.png>") }
guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: args[1]) as CFURL, nil),
  let image = CGImageSourceCreateImageAtIndex(src, 0, nil)
else { fail("cannot read image") }

let req = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: image, options: [:])
do { try handler.perform([req]) } catch { fail("vision failed: \(error)") }
guard let result = req.results?.first, !result.allInstances.isEmpty else { fail("no subject found") }
let buffer: CVPixelBuffer
do {
  buffer = try result.generateMaskedImage(
    ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: true)
} catch { fail("mask failed: \(error)") }

let ci = CIImage(cvPixelBuffer: buffer)
let ctx = CIContext()
guard let cg = ctx.createCGImage(ci, from: ci.extent) else { fail("render failed") }
guard let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: args[2]) as CFURL, UTType.png.identifier as CFString, 1, nil)
else { fail("cannot write") }
CGImageDestinationAddImage(dest, cg, nil)
guard CGImageDestinationFinalize(dest) else { fail("write failed") }
print("\(cg.width)x\(cg.height)")
