import { FC } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animations';

interface ImageGalleryProps {
  title: string;
  images: string[];
}

const ImageGallery: FC<ImageGalleryProps> = ({ title, images }) => {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="rounded-xl border border-border bg-card p-5 sm:p-8"
    >
      <h2 className="mb-5 font-heading text-xl font-bold text-foreground sm:text-2xl">{title}</h2>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
      >
        {images.map((image, index) => (
          <motion.div
            key={index}
            variants={staggerItem}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-muted"
          >
            <img
              src={image}
              alt={`${title} ${index + 1}`}
              width={800}
              height={600}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default ImageGallery;
