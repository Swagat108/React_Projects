function customRender(reactElement,mainContainer)
{
    const domElement = document.createElement(reactElement.type);
    domElement.innerHTML = reactElement.children;
  /*   domElement.setAttribute('href',reactElement.props.href);
    domElement.setAttribute('target',reactElement.props.target); */
    //This is the one by one way to set the attributes which seems to be inefficient.

    for (const prop in reactElement.props) 
    {
        domElement.setAttribute(prop,reactElement.props[prop]);
     /*    object[key]
👉 Used when the key is dynamic(stored in a variable) */


    }
    mainContainer.appendChild(domElement);
}
const reactElement = {
    type : 'a',
    props : 
    {
        href : 'https://www.amazon.in',
       target : '_blank',
    },
    children : 'Click me for the link'
}
const mainContainer = document.getElementById('root');

customRender(reactElement,mainContainer)