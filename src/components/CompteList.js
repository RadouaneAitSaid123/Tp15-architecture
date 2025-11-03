import {GET_ALL_COMPTES} from "../graphql/queries";
import {useMutation, useQuery} from "@apollo/client/react";
import {useState} from "react";
import {Dialog, DialogBackdrop, DialogPanel, DialogTitle} from "@headlessui/react";
import {ChevronDownIcon} from "@heroicons/react/16/solid";
import {ADD_TRANSACTION, SAVE_COMPTE} from "../graphql/mutations";

const CompteList = () => {

    const [saveCompte] = useMutation(SAVE_COMPTE);
    const [saveTransaction] = useMutation(ADD_TRANSACTION);

    const [solde, setSolde] = useState('');
    const [montant, setMontant] = useState('');
    const [type, setType] = useState('COURANT');
    const [typeTrans, setTypeTrans] = useState('DEPOT');

    const [open, setOpen] = useState(false);
    const [openTrans, setOpenTrans] = useState(false);
    const [selectedCompteId, setSelectedCompteId] = useState(null);

    const {loading, error, data, refetch} = useQuery(GET_ALL_COMPTES);
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await saveCompte({
                variables: {
                    compte: {
                        solde: parseFloat(solde),
                        dateCreation: new Date().toLocaleDateString(),
                        type,
                    },
                },
            });
            setSolde('');
            setType('COURANT');
            setOpen(false);
            await refetch();
        } catch (error) {
            console.error('Erreur lors de la création du compte :', error);
        }
    };

    const handleSubmitTrans = async (e) => {
        e.preventDefault();
        if (!selectedCompteId) {
            console.error("Aucun compte sélectionné pour la transaction");
            return;
        }
        try {
            await saveTransaction({
                variables: {
                    transaction: {
                        montant: parseFloat(montant),
                        type: typeTrans,
                        date: new Date().toLocaleDateString(),
                        compte: {id: selectedCompteId},
                    },
                },
            });
            setMontant('');
            setTypeTrans('DEPOT');
            setOpenTrans(false);
            setSelectedCompteId(null);
            await refetch();
        } catch (error) {
            console.error('Erreur lors de la création du transaction :', error);
        }
    };


    return (
        <div className="p-6 bg-white rounded-2xl shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">Comptes</h2>
                    <p className="text-gray-500 text-sm">
                        Liste des Comptes
                    </p>
                </div>
                <button onClick={() => setOpen(true)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium">
                    Ajouter
                </button>
            </div>
            <table className="min-w-full divide-y divide-gray-200">
                <thead>
                <tr>
                    <th className="text-left py-3.5 px-4 text-sm font-semibold text-gray-900">
                        ID
                    </th>
                    <th className="text-left py-3.5 px-4 text-sm font-semibold text-gray-900">
                        Solde
                    </th>
                    <th className="text-left py-3.5 px-4 text-sm font-semibold text-gray-900">
                        Date création
                    </th>
                    <th className="text-left py-3.5 px-4 text-sm font-semibold text-gray-900">
                        Type
                    </th>
                    <th/>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                {data.allComptes.map((compte) => (
                    <tr key={compte.id}>
                        <td className="px-4 py-4 text-sm font-medium text-gray-900">
                            {compte.id}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">{compte.solde}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{compte.dateCreation}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{compte.type}</td>
                        <td className="py-4  text-sm text-gray-600">
                            <button onClick={() => {
                                setOpenTrans(true);
                                setSelectedCompteId(compte.id);
                            }}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-2 py-2 rounded-lg font-medium">
                                Ajouter transaction
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            <Dialog open={open} onClose={setOpen} className="relative z-10">
                <DialogBackdrop
                    transition
                    className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
                />

                <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                        <DialogPanel
                            transition
                            className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
                        >
                            <div className="bg-white sm:p-4">
                                <div className="text-center sm:mt-0 sm:ml-4 sm:text-left">
                                    <DialogTitle as="h3" className="text-base font-semibold text-gray-900">
                                        Ajouter compte
                                    </DialogTitle>
                                    <form onSubmit={handleSubmit}>
                                        <div className="space-y-12">
                                            <div className="border-b border-gray-900/10 pb-5">
                                                <div className="mt-8 grid grid-cols-1 gap-y-3 sm:grid-cols-6">
                                                    <div className="sm:col-span-4">
                                                        <label htmlFor="solde"
                                                               className="block text-sm/6 font-medium text-gray-900">
                                                            Solde
                                                        </label>
                                                        <div className="mt-2">
                                                            <input
                                                                id="solde"
                                                                type="number"
                                                                value={solde}
                                                                onChange={(e) => setSolde(e.target.value)}
                                                                required
                                                                placeholder="Entrer le solde initial"
                                                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="sm:col-span-3">
                                                        <label htmlFor="type"
                                                               className="block text-sm/6 font-medium text-gray-900">
                                                            Type
                                                        </label>
                                                        <div className="mt-2 grid grid-cols-1">
                                                            <select
                                                                id="type"
                                                                value={typeTrans}
                                                                onChange={(e) => {
                                                                    setType(e.target.value)
                                                                }}
                                                                required
                                                                className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                                            >
                                                                <option value="COURANT">Courant</option>
                                                                <option value="EPARGNE">Épargne</option>
                                                            </select>
                                                            <ChevronDownIcon
                                                                aria-hidden="true"
                                                                className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-2 flex items-center justify-end gap-x-20">
                                            <button type="button" onClick={() => setOpen(false)}
                                                    className="text-sm/6 font-semibold text-gray-900">
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                            >
                                                Save
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </DialogPanel>
                    </div>
                </div>
            </Dialog>
            <Dialog open={openTrans} onClose={setOpenTrans} className="relative z-10">
                <DialogBackdrop
                    transition
                    className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
                />

                <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                        <DialogPanel
                            transition
                            className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
                        >
                            <div className="bg-white sm:p-4">
                                <div className="text-center sm:mt-0 sm:ml-4 sm:text-left">
                                    <DialogTitle as="h3" className="text-base font-semibold text-gray-900">
                                        Ajouter transaction
                                    </DialogTitle>
                                    <form onSubmit={handleSubmitTrans}>
                                        <div className="space-y-12">
                                            <div className="border-b border-gray-900/10 pb-5">
                                                <div className="mt-8 grid grid-cols-1 gap-y-3 sm:grid-cols-6">
                                                    <div className="sm:col-span-4">
                                                        <label htmlFor="montant"
                                                               className="block text-sm/6 font-medium text-gray-900">
                                                            Montant
                                                        </label>
                                                        <div className="mt-2">
                                                            <input
                                                                id="montant"
                                                                type="number"
                                                                value={montant}
                                                                onChange={(e) => setMontant(e.target.value)}
                                                                required
                                                                placeholder="Entrer le montant initial"
                                                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="sm:col-span-3">
                                                        <label htmlFor="type"
                                                               className="block text-sm/6 font-medium text-gray-900">
                                                            Type
                                                        </label>
                                                        <div className="mt-2 grid grid-cols-1">
                                                            <select
                                                                id="type"
                                                                value={typeTrans}
                                                                onChange={(e) => {
                                                                    setTypeTrans(e.target.value)
                                                                }}
                                                                required
                                                                className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                                            >
                                                                <option value="DEPOT">Dépot</option>
                                                                <option value="RETRAIT">Retrait</option>
                                                            </select>
                                                            <ChevronDownIcon
                                                                aria-hidden="true"
                                                                className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-2 flex items-center justify-end gap-x-20">
                                            <button type="button" onClick={() => setOpenTrans(false)}
                                                    className="text-sm/6 font-semibold text-gray-900">
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                            >
                                                Save
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </DialogPanel>
                    </div>
                </div>
            </Dialog>
        </div>
    );
};

export default CompteList;