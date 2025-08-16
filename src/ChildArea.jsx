const style = {
    width: "100%",
    heigth: "200px",
    backgroundColor: " khaki"
}


export const ChildArea = (props) => {
    const { open } = props;
    return (
        <>
        {open ? (
        <div style={style}>
            <p>小コンポーネント</p>
        </div> 
        ) : null}
        </>
    );
};