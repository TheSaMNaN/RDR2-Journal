import BookCover from "./components/book-cover";
import BookPages from "./components/book-pages";

export default function Page() {
  return (
    <BookCover>
      <BookPages
        left={
          <div className="font-[ArthurHand] text-black-900 text-[45px] leading-relaxed px-20">
            <p className="mb-1 italic">
              Woke up early today, the camp was quiet. Cold morning air hung
              heavy with smoke from last night’s fire. Sat down with my coffee
              and thought about the trail ahead. Things ain’t ever easy
              for us, but there’s a strange kind of peace in the struggle.
            </p>

            <img
              src="/images/campfire-sketch.png"
              alt="Campfire Sketch"
              className="my-1 mx-auto w-2/3 opacity-80"
            />

            <p className="mb-1 italic">
              Drew this to remind myself of the quiet moments.I find myself wanting to hold on to them.
            </p>
          </div>
        }
        right={
          <div className="font-[ArthurHand] text-black-900 text-[45px] leading-relaxed px-20">
            <h2 className="text-6xl mb-6">Notes and Scribbles</h2>

            <ul className="list-none space-y-3 mb-8 italic">
              <li>. Need more provisions from town</li>
              <li>. Horses seem restless at night</li>
              <li>. Dutch has a plan as always</li>
              <li>. Weather’s turning colder</li>
            </ul>

			<p className="italic">
              — I don’t know what’s coming, but I’ll face it like I always do.
            </p>

            <p className="italic">
              Sketched this on the trail. Something about the way the light
              catches the mane always settles me down.
            </p>
          </div>
		  
        }
      />
    </BookCover>
  );
}
