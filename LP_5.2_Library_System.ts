class Book {
  readonly isbn: string;
  public title: string;
  private isBorrowed: boolean;

  constructor(isbn: string, title: string) {
    this.isbn = isbn;
    this.title = title;
    this.isBorrowed = false;
  }

  borrowBook(): void {
    if (!this.isBorrowed) {
      this.isBorrowed = true;
      console.log("Successfully borrowed.");
    } else {
      console.log("Book is unavailable.");
    }
  }

  returnBook(): void {
    if (this.isBorrowed) {
      this.isBorrowed = false;
      console.log("Book returned successfully.");
    } else {
      console.log("Book is already available.");
    }
  }
}

const book = new Book("978-1234567890", "TypeScript Basics");

console.log(`ISBN: ${book.isbn}`);
console.log(`Title: ${book.title}`);

book.borrowBook();
book.borrowBook();
book.returnBook();
book.returnBook();