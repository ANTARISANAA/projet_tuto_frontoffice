import { useTranslation } from "react-i18next";
import { messages } from "./messages";

export default function Login() {
    const { t } = useTranslation();
    return(
        <div>
            <h1>{t(messages.login) }</h1>
        </div>
    )
};
