import {GET_ALL_TRANSACTIONS} from "../graphql/queries";
import {useQuery} from "@apollo/client/react";

const TransactionList = () => {


    const {loading, error, data, refetch} = useQuery(GET_ALL_TRANSACTIONS);
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;


    return (
        <div className="p-6 bg-white rounded-2xl shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">Transactions</h2>
                    <p className="text-gray-500 text-sm">
                        Liste des Transactions
                    </p>
                </div>
            </div>
            <table className="min-w-full divide-y divide-gray-200">
                <thead>
                <tr>
                    <th className="text-left py-3.5 px-4 text-sm font-semibold text-gray-900">
                        ID
                    </th>
                    <th className="text-left py-3.5 px-4 text-sm font-semibold text-gray-900">
                        Montant
                    </th>
                    <th className="text-left py-3.5 px-4 text-sm font-semibold text-gray-900">
                        Type
                    </th>
                    <th className="text-left py-3.5 px-4 text-sm font-semibold text-gray-900">
                        Date
                    </th>
                    <th className="text-left py-3.5 px-4 text-sm font-semibold text-gray-900">
                        Compte
                    </th>
                    <th/>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                {data.allTransactions.map((transaction) => (
                    <tr key={transaction.id}>
                        <td className="px-4 py-4 text-sm font-medium text-gray-900">
                            {transaction.id}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">{transaction.montant}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{transaction.type}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{transaction.date}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{transaction.compte.id}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default TransactionList;