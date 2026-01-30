// import { User } from "../../../../backend/db"
import { Appbar } from "../components/Appbar"
import { Balance } from "../components/Balance"
import { Users } from "../components/Users"
import { useEffect, useState } from "react"
import axios from "axios"
import api from "../api/axios"

export const Dashboard = () => {
    const [amount, setAmount] = useState()
    useEffect(() => { 
        api.get("http://localhost:3000/api/v1/account/balance")
        .then(response => { 
            console.log(response.data)
            setAmount(response.data.Balance.toFixed(2))
        })
    })
    return <div>
        <Appbar />
        <div className="m-8">
            <Balance value={amount} />
            <Users />
        </div>
    </div>
}