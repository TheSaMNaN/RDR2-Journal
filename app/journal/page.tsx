import BookCover from "./components/book-cover";
import BookPages from "./components/book-pages";

export default function Page() {
	return (
		<BookCover>
			<BookPages />
		</BookCover>
	);
}
