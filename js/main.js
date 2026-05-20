document.addEventListener('DOMContentLoaded',()=>{
  // Scroll reveal using IntersectionObserver
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('active')
        obs.unobserve(e.target)
      }
    })
  },{threshold:0.12})
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el))

  // Mobile nav toggle
  const btn = document.querySelector('.nav-toggle')
  const links = document.querySelector('.nav-links')
  if(btn){
    btn.addEventListener('click',()=>{
      links.style.display = links.style.display==='flex' ? 'none' : 'flex'
    })
  }

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href')
      if(href.length>1){
        e.preventDefault()
        document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'})
      }
    })
  })

  // Simple contact submit handler (no backend)
  const form = document.getElementById('contactForm')
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault()
      alert('Mensagem enviada — entraremos em contato em breve!')
      form.reset()
    })
  }
})
