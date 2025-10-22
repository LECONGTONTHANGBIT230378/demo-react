import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
    const quotes = [
        " Mỗi ngày là một cơ hội để trở nên tốt hơn.",
        " Không có gì là không thể nếu bạn tin tưởng vào bản thân.",
        " Thất bại là mẹ của thành công.",
        " Làm việc chăm chỉ sẽ đánh bại tài năng khi tài năng không chăm chỉ.",
        " Hạnh phúc không phải là đích đến, mà là hành trình.",
        "☀ Hãy mỉm cười — vì bạn đang sống trong ngày hôm nay.",
    ];

    const [quote, setQuote] = useState(quotes[0]);

    useEffect(() => {
        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * quotes.length);
            setQuote(quotes[randomIndex]);
        }, 3000); // đổi câu mỗi 3 giây

        return () => clearInterval(interval); // dọn dẹp khi component unmount
    }, [quotes]);

    return (
        <div className="container">
            <h1> Danh ngôn mỗi ngày </h1>
            <p className="quote">{quote}</p>
        </div>
    );
}

export default App;
