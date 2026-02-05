document.addEventListener('DOMContentLoaded',function(){
  // Tips filter
  const filter = document.getElementById('tipsFilter')
  const list = document.getElementById('tipsList')
  if(filter && list){
    filter.addEventListener('input', function(){
      const q = this.value.trim().toLowerCase()
      const items = list.querySelectorAll('div')
      items.forEach(item=>{
        const text = item.textContent.toLowerCase()
        item.style.display = q.length === 0 || text.includes(q) ? '' : 'none'
      })
    })
  }
  // Homepage search
  const searchBtn = document.querySelector('.search-btn')
  const searchInput = document.querySelector('.search-bar input')
  if(searchBtn && searchInput){
    searchBtn.addEventListener('click', function(){
      const query = searchInput.value.trim()
      if(query){
        window.location.href = 'map.html?q=' + encodeURIComponent(query + ', University of Namibia Main Campus')
      }
    })
    searchInput.addEventListener('keypress', function(e){
      if(e.key === 'Enter'){
        searchBtn.click()
      }
    })
  }
  // Contact form handler: opens mail client with prefilled message
  const form = document.getElementById('contactForm')
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault()
      const name = document.getElementById('contactName').value.trim()
      const email = document.getElementById('contactEmail').value.trim()
      const message = document.getElementById('contactMessage').value.trim()
      const subject = encodeURIComponent('Campus Connect Contact from ' + name)
      const body = encodeURIComponent('Name: ' + name + "\nEmail: " + email + "\n\n" + message)
      const mailto = 'mailto:campusconnect@unam.edu.na' + '?subject=' + subject + '&body=' + body
      window.location.href = mailto
    })
  }
})

function resetFilter(){
  const f = document.getElementById('tipsFilter')
  if(f){f.value='';f.dispatchEvent(new Event('input'))}
}
