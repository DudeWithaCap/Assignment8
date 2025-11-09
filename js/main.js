$(document).ready(function() {

  $("#site-logo").hover(function() {
    $(this).animate({width: '40px', height: '40px'}, 300)
           .animate({width: '20px', height: '20px'}, 300);
  });


  $('.gallery-item').on('click', function() {
    $('#lightboxImage').attr('src', $(this).data('src'));
  });

//bootstrap contact form
  (() => {
    'use strict';
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
      form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        } else {
          event.preventDefault();
          $('#sendBtn').animate({opacity: 0.3}, 200).animate({opacity: 1}, 200);
          alert('Form submitted (demo only)');
          form.reset();
        }
        form.classList.add('was-validated');
      }, false);
    });
  })();
});
