/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "oxfordlearning.com",
      "img.freepik.com",
      "encrypted-tbn0.gstatic.com",
      "i.pinimg.com",
      "www.lrischool.edu.np",
      "plus.unsplash.com",
      "media.gettyimages.com",
      "images.unsplash.com",
      "res.cloudinary.com", // <- remove http://
      "media.istockphoto.com",
      "www.schudio.com",
      "t3.ftcdn.net"
    ],
  },
};

module.exports = nextConfig;
