async function showLoader(promise) {
  const loader = document.querySelector('#loader')

  const spin = loader.animate(
    [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
    { duration: 1000, iterations: Infinity }
  )

  loader.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 500,
    fill: 'both',
  })

  await promise

  await loader.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 500,
    fill: 'both',
  }).finished

  spin.cancel()

  return promise
}

showLoader(
  fetch('https://example.com/api/users').then((response) => response.json())
)
