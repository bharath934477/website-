function orderNow() {
  alert("Redirecting to Order Page...");
  // You can also redirect with: window.location.href = 'order.html';
}

function addToCart(item) {
  alert(`${item} has been added to your cart!`);
}
const toggleButton = document.getElementById('menu-toggle');
const sideMenu = document.getElementById('side-menu');

toggleButton.addEventListener('click', () => {
  sideMenu.classList.toggle('open');
});
    function filterItems() {
      const input = document.getElementById('searchBar').value.toLowerCase();
      const list = document.getElementById('itemList');
      const items = list.querySelectorAll('li');
      let hasMatch = false;

      items.forEach(item => {
        if (item.textContent.toLowerCase().includes(input) && input !== '') {
          item.style.display = 'block';
          hasMatch = true;
        } else {
          item.style.display = 'none';
        }
      });

      list.style.display = hasMatch ? 'block' : 'none';
    }