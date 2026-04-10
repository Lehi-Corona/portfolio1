const currentYear = document.querySelector('#currentYear');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// get me a list of all the items to watch
const myListOfItems = document.querySelectorAll('section')

// a comma deliniated list of name/value pairs controlling how the observer works
let observerOptions = {
    //null is the default and references the viewport
    root: null,
    //alters the viewport. negative values decrease the size.
    rootMargin: '0px 0px -30px 0px',
    //0 is barely showing, 1 is fully showing
    threshold: .25
  }

// AllItems is a list of all elements being watched
const myObserver = new IntersectionObserver(allItems => {
    allItems.forEach(singleItem => {
        if (singleItem.isIntersecting){
            singleItem.target.classList.add('is-visible');
            hiliteNav(singleItem.target)
        }
    })
}, observerOptions)

// function to hilight the current navigation items
function hiliteNav(x) {
	const currentActive = document.querySelector('.active');
	if (currentActive) {
		currentActive.classList.remove('active');
	}
	let theid = x.getAttribute('id');
	let newActiveLink = document.querySelector(`[href="#${theid}"]`)
	if (newActiveLink) {
		newActiveLink.parentElement.classList.add('active');
	}
}

//call the function for each element in the list
myListOfItems[0]?.classList.add('is-visible');

myListOfItems.forEach(item => {
    if (prefersReducedMotion) {
        item.classList.add('is-visible');
    }
    myObserver.observe(item)
});
