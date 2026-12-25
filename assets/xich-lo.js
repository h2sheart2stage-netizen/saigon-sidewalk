const DAI = 2465, thuoc = document.querySelector( '#thuoc' ), chu = document.documentElement.lang === 'vi' ? '2.465' : '2,465';
let cao = 0;
const ve = () => {

	const h = document.body.offsetHeight;
	if ( Math.abs( h - cao ) < 4 ) return;
	cao = h;
	const mm = h / DAI;
	thuoc.style.setProperty( '--mm', mm + 'px' );
	thuoc.replaceChildren( ...Array.from( { length: 24 }, ( _, i ) => { const s = document.createElement( 'span' ); s.style.top = ( i + 1 ) * 100 * mm + 'px'; s.textContent = ( i + 1 ) * 100; return s; } ) );
	const s = document.createElement( 'span' ); s.style.top = h + 'px'; s.textContent = chu; thuoc.append( s );

};
new ResizeObserver( ve ).observe( document.body );


const k = document.querySelector( '#khungXoay' );
document.querySelectorAll( '[data-xoay]' ).forEach( ( a ) => a.addEventListener( 'click', ( e ) => {

	if ( e.metaKey || e.ctrlKey || e.shiftKey ) return;
	e.preventDefault();
	if ( ! k.querySelector( 'iframe' ) ) {

		const f = document.createElement( 'iframe' ), d = document.createElement( 'button' );
		f.src = k.dataset.nhung; f.title = k.dataset.ten; f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true;
		d.type = 'button'; d.className = 'dong'; d.textContent = k.dataset.dong;
		d.addEventListener( 'click', () => { f.remove(); d.remove(); a.focus( { preventScroll: true } ); } );
		k.append( f, d );

	}
	k.scrollIntoView( { block: 'center' } );

} ) );