const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";
const TODAY = new Date("2026-12-01");

async function runLibraryExercise() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const { books, members, loans } = await response.json();

    // 1. Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
    const bookSummaries = [];
    books.forEach((book) => {
      bookSummaries.push({
        title: book.title,
        genre: book.genre,
      });
    });
    console.log("1. Book Summaries:", bookSummaries);

    // 2. Use map() to build an array of member full names
    const memberFullNames = members.map(
      (member) => `${member.firstName} ${member.lastName}`
    );
    console.log("2. Member Full Names:", memberFullNames);

    // 3. Build an array of all the genres, with no duplicates
    const uniqueGenres = [...new Set(books.map((book) => book.genre))];
    console.log("3. Unique Genres:", uniqueGenres);

    // 4. Build an array of the books that are out of stock (available is 0)
    const outOfStockBooks = books.filter((book) => book.available === 0);
    console.log("4. Out of Stock Books:", outOfStockBooks);

    // 5. Build an array of overdue loans: not yet returned and due before today (1 December 2026)
    const overdueLoans = loans.filter((loan) => {
      const isNotReturned = loan.returned === null;
      const isPastDue = new Date(loan.due) < TODAY;
      return isNotReturned && isPastDue;
    });
    console.log("5. Overdue Loans:", overdueLoans);

    // 6. Combine the members and loans to build an array of { name, totalLoans } objects
    const memberLoanCounts = members.map((member) => {
      const totalLoans = loans.filter(
        (loan) => loan.memberId === member.id
      ).length;

      return {
        name: `${member.firstName} ${member.lastName}`,
        totalLoans,
      };
    });
    console.log("6. Member Loan Counts:", memberLoanCounts);
  } catch (error) {
    console.error("Failed to fetch library data:", error);
  }
}

runLibraryExercise();