const List = ({ todos }) => {
    return (
        <form>
        <ul>
            {todos.map((todo, index) => (
                <li key={index}>{todo}</li>
            ))}
        </ul>
        </form>
    )
}   
export default List;
