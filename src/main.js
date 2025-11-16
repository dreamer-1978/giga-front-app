import './styles/style.scss'

const form = document.querySelector('#form');
const content = document.querySelector('.response__content')
const buttonSearch = document.querySelector('#search-button')
const sectionResponse = document.querySelector('.response')

async function sendText (text) {
  const url = `https://giga-chat-teal.vercel.app/data?content=${encodeURI(text)}`
  buttonSearch.classList.add('spinner')
  const response = await fetch(url)
  if (response.ok){
    const answer = await  response.json()
    sectionResponse.classList.remove('visually-hidden')
    content.innerHTML = answer.message
    buttonSearch.classList.remove('spinner')
    form.reset()
  }

}

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  if (!form.reportValidity()) {
    return;
  }
  const formData = new FormData(form)
  let inputText = formData.get('search-task')

  if (inputText.trim().length > 0) {
    try {
      await sendText(inputText)
    } catch ( error) {
      console.log('ERROR', error)
    }
  }

})
