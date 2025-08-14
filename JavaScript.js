const pictureHTML = document.querySelector("#picture");

GetRandomPicture();

function GetRandomPicture() {
  fetch('https://api.unsplash.com/photos/random?client_id=your_API_key') //WRITE HERE YOUR API KEY!
  .then(response => response.json())
  .then(data => {
    console.log(data);
    pictureHTML.src = data.urls.regular;
  })
  .catch(error => {
    console.log(error);
  });
}