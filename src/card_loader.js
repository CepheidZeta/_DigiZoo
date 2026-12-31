import { animals } from "./animals"

const cards = []
const star = "&#10022;"

// Loading all the information from the animals.js file and creating "card"
// HTML entities.
for (let animal of animals)
{
	const card = document.createElement("div")

	const name = document.createElement("p")
	const board = document.createElement("div")
	const image = document.createElement("img")
	const details_text = document.createElement("p")
	const buttons = document.createElement("div")
	const details = document.createElement("button")
	const add = document.createElement("button")
	const remove = document.createElement("button")
	const count = document.createElement("p")

	name.innerHTML = animal.name.toUpperCase()
	name.innerHTML += ` ${star} ${animal.stats[4]} PHP`
	name.classList.add(animal.group)

	image.src = animal.path
	image.alt = animal.name

	let stats = animal.stats
	details_text.innerHTML = `${animal.details}<br><br>`
	details_text.innerHTML += `Friendliness: ${star.repeat(stats[0])}<br>`
	details_text.innerHTML += `Tamability: ${star.repeat(stats[1])}<br>`
	details_text.innerHTML += `Playfulness: ${star.repeat(stats[2])}<br>`
	details_text.innerHTML += `Maintenance: ${star.repeat(stats[3])}<br>`
	// details_text.innerHTML += `Price: ${animal.stats[4]} PHP<br><br>`
	details_text.innerHTML += `<br>Pic. by ${animal.credits}`
	details_text.id = animal.name.toLowerCase() + "-details-text"

	board.classList.add("centered")
	board.classList.add("board")
	board.appendChild(image)
	board.appendChild(details_text)

	details_text.style.display = "none"

	details.innerHTML = "Details"
	details.id = animal.name.toLowerCase() + "-details"
	details.classList.add("details")
	details.classList.add("can-hover")

	add.innerHTML = "Add"
	add.id = animal.name.toLowerCase() + "-add"
	add.classList.add("cart")
	add.classList.add("can-hover")

	remove.innerHTML = "Remove"
	remove.id = animal.name.toLowerCase() + "-remove"
	remove.classList.add("remove")
	remove.classList.add("can-hover")

	count.innerHTML = 0
	count.id = animal.name.toLowerCase() + "-count"
	count.classList.add("count")

	buttons.classList.add("centered")
	buttons.appendChild(add)
	buttons.appendChild(remove)
	buttons.appendChild(count)
	buttons.appendChild(details)

	card.id = animal.name.toLowerCase()
	card.classList.add(animal.group)
	card.classList.add("card")
	card.classList.add("centered")
	card.appendChild(name)
	card.appendChild(board)
	card.appendChild(buttons)

	cards.push(card)
}

export { cards }