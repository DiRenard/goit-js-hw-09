import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const images = [
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/raccoon-4200211_640.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/raccoon-4200211_1280.jpg',
    description: 'Raccoon',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2016/11/14/04/45/elephant-1822636_640.jpg',
    original:
      'https://cdn.pixabay.com/photo/2016/11/14/04/45/elephant-1822636_1280.jpg',
    description: 'Elephant',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2017/02/20/18/03/cat-2083492_640.jpg',
    original:
      'https://cdn.pixabay.com/photo/2017/02/20/18/03/cat-2083492_1280.jpg',
    description: 'Cat',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2013/07/18/20/26/sea-164989_640.jpg',
    original:
      'https://cdn.pixabay.com/photo/2013/07/18/20/26/sea-164989_1280.jpg',
    description: 'Sea',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_640.jpg',
    original:
      'https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg',
    description: 'Tree',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2017/08/06/12/06/people-2591874_640.jpg',
    original:
      'https://cdn.pixabay.com/photo/2017/08/06/12/06/people-2591874_1280.jpg',
    description: 'People',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2016/11/29/05/45/astronomy-1867616_640.jpg',
    original:
      'https://cdn.pixabay.com/photo/2016/11/29/05/45/astronomy-1867616_1280.jpg',
    description: 'Astronomy',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2015/07/27/20/16/book-863418_640.jpg',
    original:
      'https://cdn.pixabay.com/photo/2015/07/27/20/16/book-863418_1280.jpg',
    description: 'Book',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2016/11/29/09/16/architecture-1868667_640.jpg',
    original:
      'https://cdn.pixabay.com/photo/2016/11/29/09/16/architecture-1868667_1280.jpg',
    description: 'Architecture',
  },
];

const gallery = document.querySelector('.gallery');

gallery.insertAdjacentHTML(
  'beforeend',
  images
    .map(
      ({ preview, original, description }) => `
        <li class="gallery-item">
          <a class="gallery-link" href="${original}" data-description="${description}">
            <img
              class="gallery-image"
              src="${preview}"
              alt="${description}"
            />
          </a>
        </li>
      `
    )
    .join('')
);

const lightbox = GLightbox({
  selector: '.gallery-link',
  loop: true,
});
