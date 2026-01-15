// Authentication utility functions

export const isUserLoggedIn = () => {
  const currentUser = localStorage.getItem('currentUser')
  return !!currentUser
}

export const isAdmin = () => {
  const adminSession = localStorage.getItem('adminSession')
  return adminSession === 'true'
}

export const requireAuth = (navigate) => {
  if (!isUserLoggedIn()) {
    alert('First Complete the Registration')
    navigate('/register')
    return false
  }
  return true
}





