

// document.querySelectorAll(".thumb").forEach(img => {
//   img.addEventListener("click", (e) => {
//     const page = e.target.getAttribute("data-page");
//     document.getElementById("frame").src = page;
//   });
// });


const sidebar = document.getElementById('sidebar');
const addBtn = document.querySelector('.add-btn');
const fileInput = document.getElementById('fileInput');
const viewerFrame = document.getElementById('frame');

function makeThumbnailInteractive(img) {
  img.addEventListener('click', () => {

    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    img.classList.add('active');


    if (img.dataset.page) {

      viewerFrame.src = img.dataset.page;
    } else if (img.dataset.localImage) {

      const htmlContent = `
        <html>
          <body style="margin:0; display:flex; align-items:center; justify-content:center; background:#fff;">
            <img src="${img.dataset.localImage}" style="max-width:100%; max-height:100%;">
          </body>
        </html>`;
      viewerFrame.srcdoc = htmlContent;
    }
  });
}

document.querySelectorAll('.thumb').forEach(makeThumbnailInteractive);

addBtn.addEventListener('click', () => {
  fileInput.click();
});

fileInput.addEventListener('change', (event) => {
  const files = Array.from(event.target.files);

  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = function (e) {
      const newImg = document.createElement('img');
      newImg.src = e.target.result;
      newImg.className = 'thumb';
      newImg.dataset.localImage = e.target.result;

      sidebar.insertBefore(newImg, addBtn.parentElement);

      makeThumbnailInteractive(newImg);
    };
    reader.readAsDataURL(file);
  });

  fileInput.value = '';
});

