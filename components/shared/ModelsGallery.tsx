import Image from "next/image";

type Model = {
  id: string;
  name: string;
  images: string[];
};

type ModelsGalleryProps = {
  models: Model[];
  brandName: string;
};

export default function ModelsGallery({
  models,
  brandName,
}: ModelsGalleryProps) {
  return (
    <section className="bg-ivory px-6 py-16 md:px-12 md:py-20 lg:px-20">
      <div className="mx-auto max-w-220 space-y-20 ">
        {models.map((model) => (
          <div key={model.id}>
            <h2 className="mb-6 font-display text-3xl md:text-4xl">
              {model.name}
            </h2>
              <div className="grid grid-cols-2 gap-3 md:gap-6">
              {model.images.map((image, index) => (
                <div
                  key={image}
                  className="relative aspect-4/5 overflow-hidden bg-[#EAE4DA] shadow-md shadow-espresso/10"
                >
                  <Image
                    src={image}
                    alt={`${model.name} - ${brandName}, foto ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover saturate-[0.85] contrast-[0.92]"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}