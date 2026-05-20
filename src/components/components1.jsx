// 定义第一个组件, 首字母要大写
function AboutMe(){
    return(
        <div>
            <h1>About Me</h1>
        </div>
    );
}

// 定义第二个组件
function Footer() {
  return <footer>版权所有 © 2026</footer>;
}

function Home(){
    return(
        <div>
            <h1>Home</h1>
        </div>
    );
}

function ButtonA(props){
    return(
        <div>
            <p>{props.name}</p>
            <p>{props.age}</p>
            <button onClick={props.onClick}>点击我</button>
        </div>
    )
}

function LabelList(props){
    return(
        <div>
            {props.items.map(each => {
                return(
                    <div>{each}</div>
                )
            })}
        </div>
    )
}

// 导出默认组件
export default AboutMe;

// 导出另一个组件
export {Footer,Home,ButtonA,LabelList};