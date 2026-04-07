export const metadata = {
  title: "How to Resize Images for Every Social Media Platform",
  description: "A guide to getting your image dimensions right for every major social platform.",
  publishedAt: "2025-12-10",
  author: "PicCut Team",
  category: "Guides",
  tags: ["social media", "image sizing", "guide"],
};

export default function Post() {
  return (
    <article className="prose prose-gray max-w-none">
      <p>
        Getting image sizes right for social media can be a headache. Every platform has
        different requirements, and uploading the wrong dimensions means your content gets
        cropped awkwardly or looks blurry. Here is a breakdown of the sizes you need to
        know for the major platforms.
      </p>

      <h2>Instagram</h2>
      <p>
        Instagram supports several aspect ratios. Square posts should be 1080x1080 pixels.
        Portrait posts work best at 1080x1350, and landscape at 1080x566. Stories and
        Reels should be 1080x1920 for full-screen vertical content. Profile pictures
        display at 320x320, though uploading at a higher resolution is recommended.
      </p>

      <h2>Twitter (X)</h2>
      <p>
        For Twitter, in-feed images should be 1200x675 pixels for a 16:9 aspect ratio.
        Single images can also work at 1200x1200 for a square crop. Header photos should
        be 1500x500. Keep in mind that Twitter compresses images heavily, so uploading PNGs
        for graphics and high-quality JPEGs for photos will give you the best results.
      </p>

      <h2>LinkedIn</h2>
      <p>
        LinkedIn feed images perform best at 1200x627 pixels. Company page cover images
        should be 1128x191. For articles, the recommended header image size is 1200x644.
        LinkedIn tends to favor professional-looking imagery, so keep your visuals clean
        and high-resolution.
      </p>

      <h2>Facebook</h2>
      <p>
        Facebook feed images should be 1200x630 pixels. Cover photos for pages work best
        at 820x312 on desktop, though they display differently on mobile. Event cover
        images are 1200x628, and story images should be 1080x1920. Facebook supports both
        JPEG and PNG formats, but JPEGs tend to load faster in feeds.
      </p>

      <h2>Making It Easier</h2>
      <p>
        Manually resizing images for each platform is time-consuming, especially when you
        are managing multiple accounts. Tools that offer preset dimensions for each
        platform can save you significant time. Look for batch processing capabilities so
        you can resize entire sets of images at once rather than one by one.
      </p>
    </article>
  );
}
