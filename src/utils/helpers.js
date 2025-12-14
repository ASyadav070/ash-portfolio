// General helper functions

export const classNames = (...classes) => {
  return classes.filter(Boolean).join(' ')
}

export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Add more helper functions as needed
