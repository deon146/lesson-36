// $(window).ready(function(){ 
//     alert("ready");
// });
// $('#header')
// $('#list')
// $('.item')
// $('p')
// $('a.test:first')
// $('tr:odd')
// $('#myform :input')
// $('div:visible')
// $('div:animated')
// $('p#header')
// $('p.item')
// $('p#header.item')

    $('li').click(function(){
         alert('clicked');
    })
   
    $('#btn').click(function(){
        console.log($('#h1').text());
        $('#h1').text('testing text');
         $('#h1').append('extra');
    });

    $('#btn2').on('click', function(){
        console.log('second button is clicked');

    });
    $('#mydiv').click(function(){
        $(this).addClass('clicked');
    })

    .find('span')
    .attr('title','hover over me')

     $('#btn3').click(function(){
        $(".hidden").show('slow');
     });

    $('#btn4').click(function(){
        $(".hidden").hide();
     });

     $('#square').click(function(){
        $('#square').animate({
            'width':'200px',
            'height':'200px'


        });
     });
     $('.testing').click(function(){
        $('.testing').animate({
            'left':'+=50px',
            'fontsize':'30px' 
        },
        300,
        function(){
            console.log('animation is completed')
        }

    );
     });