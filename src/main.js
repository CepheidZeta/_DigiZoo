import { cards } from "./card_loader"
import { animals } from "./animals"
import * as EL from "./elements"

// Acts as an enum for all the possible modes of the interface.
const modes = {
	display:  0,
	cart:     1,
	checkout: 2,
}

// Global variables to be accessed by all functions.
const globals = {
	mode: modes.display,
	previous_group: EL.all,
	group: "all",
	current_search: "",
	open_details: null,
	cart_count: 0,
}

// The main list to hold user cart content.
const cart_content = []

// Updates the display of the cards depending on mode, group, and search term.
function update_cards()
{
	EL.no_results.style.display = "none"

	if (globals.mode != modes.display)
	{
		for (let card of cards) { card.style.display = "none" }
		return;
	}

	let match_count = 0

	for (let entry of cart_content)
	{
		const temp = document.getElementById(entry.id)

		temp.classList.remove("card-compact")
		temp.classList.add("card")
	}

	for (let card of cards)
	{
		if (card.id.includes(globals.current_search) == false)
		{
			card.style.display = "none"
			continue
		}

		if (globals.group == "all" || card.classList.contains(globals.group))
		{
			card.style.display = "flex"
			match_count ++
		}
		else { card.style.display = "none" }
	}

	if (match_count == 0 && globals.mode == modes.display)
	{
		EL.no_results.style.display = "block"
	}
}

// Recolors the border of the card display box.
function recolor_display()
{
	EL.display.style.borderColor = `var(--${globals.group})`
}

// Adds an event listener to the given group selection button.
function prepare_group_button(element)
{
	element.addEventListener("click", function()
		{
			// Toggling other options inactive.
			globals.mode = modes.display
			globals.group = element.id
			globals.previous_group.classList.toggle("can-hover")
			globals.previous_group.classList.toggle("is-selected")
			globals.previous_group = element
			element.classList.toggle("can-hover")
			element.classList.toggle("is-selected")
			EL.cart_info.style.display = "none"
			recolor_display()
			update_cards()
		}
	)
}
// Adds an event listener to the cart button.
function prepare_cart_button()
{
	EL.cart.addEventListener("click", function()
		{
			if (globals.mode == modes.cart)
			{
				return;
			}

			EL.cart_info.style.display = "block"

			// Toggling non-cart elements inactive.
			globals.mode = modes.cart
			globals.group = EL.cart.id
			globals.previous_group.classList.toggle("can-hover")
			globals.previous_group.classList.toggle("is-selected")
			globals.previous_group = EL.cart
			EL.cart.classList.toggle("can-hover")
			EL.cart.classList.toggle("is-selected")
			recolor_display()
			update_cards()
			EL.search.value = ""
			globals.current_search = ""

			// Showing the cards.
			for (let entry of cart_content)
			{
				if (entry.count == 0)
				{
					continue
				}

				const temp = document.getElementById(entry.id)

				temp.classList.toggle("card")
				temp.classList.toggle("card-compact")
				temp.style.display = "flex"
			}

			// Showing the checkout section.
			// The prices are all 10 pesos for convenience.
			// An actual system would somehow import the individual prices.
			if (globals.cart_count > 0)
			{
				EL.checkout.style.display = "grid"
			}
		}
	)
}

// Adds an event listener to the given details button.
function prepare_details_button(card)
{
	const details_button = document.getElementById(card.id + "-details")
	const details_text = document.getElementById(card.id + "-details-text")

	details_button.addEventListener("click", function()
		{
			if (details_button.innerHTML == "Close")
			{
				update_cards()
				details_text.style.display = "none"
				details_button.innerHTML = "Details"
				return;
			}

			details_button.innerHTML = "Close"
			update_cards()
			card.style.display = "flex"
			details_text.style.display = "block"
		}
	)
}

// Adds an event listener to the given add-to-cart button.
function prepare_add_button(card)
{
	const add_button = document.getElementById(card.id + "-add")
	const count = document.getElementById(card.id + "-count")

	add_button.addEventListener("click", function()
		{
			for (let cart_entry of cart_content)
			{
				if (cart_entry.id == card.id)
				{
					cart_entry.count ++
					globals.cart_count ++
					EL.cart_count.innerHTML = globals.cart_count
					EL.cart_count2.innerHTML = globals.cart_count
					count.innerHTML = cart_entry.count
					EL.price.innerHTML = globals.cart_count * 10
					return
				}
			}

			cart_content.push({
				id: card.id,
				count: 1,
			})
			globals.cart_count ++
			EL.cart_count.innerHTML = globals.cart_count
			EL.cart_count2.innerHTML = globals.cart_count
			document.getElementById(card.id + "-count").innerHTML = 1
			EL.price.innerHTML = globals.cart_count * 10
		}
	)
}

// Adds an event listener to the given remove-from-cart button.
function prepare_remove_button(card)
{
	const remove_button = document.getElementById(card.id + "-remove")
	const count = document.getElementById(card.id + "-count")

	remove_button.addEventListener("click", function()
		{
			for (let cart_entry of cart_content)
			{
				if (cart_entry.id == card.id && cart_entry.count >= 1)
				{
					cart_entry.count --
					globals.cart_count --
					EL.cart_count.innerHTML = globals.cart_count
					EL.cart_count2.innerHTML = globals.cart_count
					count.innerHTML = cart_entry.count
					EL.price.innerHTML = globals.cart_count * 10

					if (cart_entry.count == 0)
					{
						card.style.display = "none"
					}
					if (globals.cart_count == 0)
					{
						EL.checkout.style.display = "none"
					}

					return
				}
			}
		}
	)
}

////////////////////////////////////////////////////////////////////////////////

// Adding event listeners to various elements.
EL.search.addEventListener("input", function()
	{
		globals.current_search = EL.search.value.trim().toLowerCase()
		update_cards()
	}
)
prepare_group_button(EL.all)
prepare_group_button(EL.mammal)
prepare_group_button(EL.bird)
prepare_group_button(EL.fish)
prepare_group_button(EL.reptile)
prepare_group_button(EL.amphibian)
prepare_cart_button()
EL.proceed.addEventListener("click", function()
	{
		// Hiding all the cards.
		for (let cart_entry of cart_content)
		{
			const temp = document.getElementById(cart_entry.id)

			temp.style.display = "none"
			temp.classList.toggle("card")
			temp.classList.toggle("card-compact")
		}

		// Removing all the cards.
		while (cart_content.length > 0)
		{
			cart_content.pop()
		}
		globals.cart_count = 0

		// Resetting counts.
		EL.cart_count.innerHTML = 0
		EL.cart_count2.innerHTML = 0
		EL.price.innerHTML = 0
		EL.checkout.style.display = "none"

		window.alert("Thank you for your purchase!\n\n- _DigiZoo")
	}
)

////////////////////////////////////////////////////////////////////////////////

// Adding all the cards to the display box.
for (let card of cards)
{
	EL.display.appendChild(card)
	prepare_details_button(card)
	prepare_add_button(card)
	prepare_remove_button(card)
}

globals.previous_group.classList.toggle("can-hover")
globals.previous_group.classList.toggle("is-selected")

EL.cart_count.innerHTML = globals.cart_count