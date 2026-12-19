import { FC } from 'react';

interface ImageGalleryProps {
  title: string;
  images: string[];
}

const ImageGallery: FC<ImageGalleryProps> = ({ title, images }) => {
  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-8">
      <h2 className="mb-5 font-heading text-xl font-bold text-foreground sm:text-2xl">{title}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {images.map((image, index) => (
          <div key={index} className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-muted">
            <img
              src={image}
              alt={`${title} ${index + 1}`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImageGallery;
