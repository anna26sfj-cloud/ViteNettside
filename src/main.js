import './style.css'
import axios from 'axios'

// Hent sitat fra API
async function hentSitat() {
  const sitat = document.querySelector('#sitat')
  const forfatter = document.querySelector('#forfatter')

  sitat.textContent = 'Laster...'
  forfatter.textContent = ''

  try {
    const response = await axios.get('https://dummyjson.com/quotes/random')
    sitat.textContent = `"${response.data.quote}"`
    forfatter.textContent = `— ${response.data.author}`
  } catch (error) {
    sitat.textContent = 'Kunne ikke laste sitat. Prøv igjen!'
    forfatter.textContent = ''
  }
}

// Hent sitat når siden lastes
hentSitat()

// Hent nytt sitat når knappen trykkes
document.querySelector('#knapp').addEventListener('click', hentSitat)