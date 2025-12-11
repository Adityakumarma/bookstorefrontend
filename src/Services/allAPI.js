import commonAPI from "./commonAPI";
import SERVERURL from "./serverURL";

// register

export const registerAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVERURL}/register`, reqBody)
}

// login

export const loginAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVERURL}/login`, reqBody)
}

// google login
export const googleLoginAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVERURL}/google-login`, reqBody)
}

// get home book

export const getHomeBookAPI = async () => {
    return await commonAPI("GET", `${SERVERURL}/home-books`)
}



// ---------------  user  ---------------------

// addbook
export const addBookAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${SERVERURL}/add-book`, reqBody, reqHeader)
}

// get All Books
export const getAllBooksAPI = async (searchkey, reqHeader) => {
    return await commonAPI("GET", `${SERVERURL}/all-books?search=${searchkey}`, {}, reqHeader)
}

// get a book
export const getABookAPI = async (bookID, reqHeader) => {
    return await commonAPI("GET", `${SERVERURL}/view-book/${bookID}`, {}, reqHeader)
}

// get user added books
export const getUserBooksAPI = async (reqHeader) => {
    return await commonAPI("GET", `${SERVERURL}/userbooks`, {}, reqHeader)
}

// delete user added book
export const deleteUserAddedBookAPI = async (id) => {
    return await commonAPI("DELETE", `${SERVERURL}/delete-book/${id}`)
}

// purchasehistory
export const getUserPurchaseHistoryAPI = async (reqHeader) => {
    return await commonAPI('GET', `${SERVERURL}/purchasehistory`, '', reqHeader)
}

// update User Profile
export const updateUserProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI('PUT', `${SERVERURL}/update-userprofile`, reqBody, reqHeader)
}

// make payment
export const makePaymentAPI = async (reqBody, reqHeader) => {
    return await commonAPI('PUT', `${SERVERURL}/make-payment`, reqBody, reqHeader)
}


// ---------- admin --------------

// Admin get all books

export const getAllBooksAdminAPI = async () => {
    return await commonAPI('GET', `${SERVERURL}/get-allbooks`)
}

// update book status
export const approveBookStatusAPI = async (id) => {
    return await commonAPI('PUT', `${SERVERURL}/update-book/${id}`)
}

// get all users in admin
export const getAllUsersAPI = async (reqHeader) => {
    return await commonAPI('GET', `${SERVERURL}/get-allusers`, "", reqHeader)
}

// update admin profile
export const updateAdminProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI('PUT', `${SERVERURL}/update-adminprofile`, reqBody, reqHeader)
}