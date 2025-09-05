import styles from "../../Component/Cards/Card.module.css";
import Button from "../Buttons/Button";
export default function Card({
    title, 
    money, 
    buttonText, 
    buttonType, 
    handleClick, 
    success = true,
}){
    return (
        <div className={styles.card}>
            <h3 className={styles.cardTitle}>
                {`${title}: `}
                <span className = {success ? styles.success : styles.failure}>
                    {`₹${money}`}
                </span>
            </h3>
            <Button handleClick = {handleClick} variant = {buttonType}>
                {buttonText}
            </Button>
        </div>
    )
}    