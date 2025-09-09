function addLanguage(langName) {
    const li = document.createElement('li')

    li.innerHTML = `${langName}`
    document.querySelector('.language').appendChild(li)
}

addLanguage("Python")
addLanguage("TypeScript")


function addOptiLanguage(langName) {
    const li = document.createElement('li')
    li.appendChild(document.createTextNode(langName))
    document.querySelector(".language").appendChild(li)
}

addOptiLanguage("golang");


//edit 
const secondLang = document.querySelector("li:nth-child(2)")

console.log(secondLang);
// secondLnag.innerHTML = "MOJO"

const newli = document.createElement('li')

newli.textContent = "mojo"

secondLang.replaceWith(newli)


//edit
    const firstLang = document.querySelector("li:first-child")
    firstLang.outerHTML = '<li>TypeScript</li>'

    //remove
    const lastLang = document.querySelector('li:last-child')
    lastLang.remove()
