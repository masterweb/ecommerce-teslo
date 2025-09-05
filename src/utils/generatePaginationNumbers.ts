export const generatePaginationNumbers = (currentPage: number, totalPages: number) => {
    // if total pages number is 7 o less, let's show all pages without ellipsis
    if(totalPages <= 7){
        return Array.from({length: totalPages},(_, i) => i + 1); // [1, 2, 3, 4, 5, 6, 7]
    }

    // if current page is between 2 the first three pages, show the first three pages, ellipsis and the last two pages
    if(currentPage <= 3){
        return [1,2,3, '...', totalPages - 1, totalPages]; // [1, 2, 3, '...', 6, 7] if totalPages is 7
    }

    // if the current page is between the last three pages, show the first two pages, ellipsis and the last three pages
    if(currentPage >= totalPages - 2){
        return [1,2,'...', totalPages - 2, totalPages - 1, totalPages]; // [1, 2, '...', 5, 6, 7] if totalPages is 7
    }

    // if the current page is between middle pages, show the first two pages, ellipsis, current page and the last two pages
    return [1,2,'...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages]; 
}