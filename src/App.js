import './App.css';
import {ApolloProvider} from "@apollo/client/react";
import {client} from "./apollo/client";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import CompteList from "./components/CompteList";
import React from "react";
import NavBare from "./components/NavBare";
import TransactionList from "./components/TransactionList";

function App() {
    return (
        <ApolloProvider client={client}>
            <BrowserRouter>
                <NavBare/>
                <main className="mx-auto max-w-7xl p-6">
                    <Routes>
                        <Route path="/" element={<CompteList/>}/>
                        <Route path="/comptes" element={<CompteList/>}/>
                        <Route path="/transactions" element={<TransactionList/>}/>
                    </Routes>
                </main>
            </BrowserRouter>
        </ApolloProvider>
    );
}

export default App;
