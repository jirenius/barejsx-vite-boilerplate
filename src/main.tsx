import { Elem } from 'barejsx';

const elem = <Elem>
	<h1>Greeting</h1>
	<div class="example">Hello, world!</div>
</Elem> as Elem;

elem.render(document.body);
