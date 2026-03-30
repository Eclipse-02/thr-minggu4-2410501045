import React, { useState, Dispatch, SetStateAction } from 'react'
import { View, Text, TouchableOpacity, TextInput } from 'react-native'

import { cssInterop } from 'nativewind';
import { Dropdown } from 'react-native-element-dropdown';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import useExpenseActions from '@/hooks/useExpenseActions';

type Props = {
    updateIsFormOpen: Dispatch<SetStateAction<boolean>>,
};

cssInterop(Dropdown, {
    className: {
        target: "style",
    },
    placeholderClassName: {
        target: "placeholderStyle",
    },
    selectedTextClassName: {
        target: "selectedTextStyle",
    },
    activeColorClassName: {
        target: "activeColor",
    },
    itemTextClassName: {
        target: "itemTextStyle",
    },
    containerClassName: {
        target: "containerStyle",
    },
});

const dropdownData = [
    { label: 'Bensin', value: 'Bensin' },
    { label: 'Tol', value: 'Tol' },
    { label: 'Oleh-oleh', value: 'Oleh-oleh' },
    { label: 'Lainnya', value: 'Lainnya' },
];

export default function ExpenseForm({ updateIsFormOpen }: Props) {
    const { addItem } = useExpenseActions();

    const [dropdownValue, setDropdownValue] = useState("");
    const [descValue, setDescValue] = useState("");
    const [amountValue, setAmountValue] = useState("");

    return (
        <View className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 gap-3 mb-4">
            <View className="flex-row items-center justify-between mb-2">
                <Text className="font-semibold text-gray-900 dark:text-white">Tambah Pengeluaran Baru</Text>
                <TouchableOpacity onPress={() => updateIsFormOpen(false)} className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300">
                    <MaterialIcons name="close" size={24} color="#9ca3af" />
                </TouchableOpacity>
            </View>

            <View>
                <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Kategori</Text>
                <Dropdown
                    className={`w-full px-3 py-2.5 rounded-lg bg-white dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 focus:border-emerald-500`}
                    placeholderClassName={`text-sm text-gray-400 dark:text-gray-500`}
                    selectedTextClassName={`text-sm text-gray-400 dark:text-white`}
                    itemTextClassName={`text-sm text-gray-700 dark:text-white`}
                    containerClassName={`rounded-lg dark:bg-gray-700`}
                    activeColorClassName={`text-gray-500`}
                    data={dropdownData}
                    maxHeight={300}
                    labelField="label"
                    valueField="value"
                    placeholder="Pilih Kategori"
                    value={dropdownValue}
                    onChange={item => {
                        setDropdownValue(item.value);
                    }}
                />
            </View>

            <View>
                <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Keterangan</Text>
                <TextInput
                    value={descValue}
                    onChangeText={setDescValue}
                    keyboardType="default"
                    placeholder="Contoh: Isi bensin Pertamax"
                    className="w-full px-3 py-2.5 border-2 border-gray-300 dark:border-gray-600 focus:border-emerald-500 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 placeholder:dark:text-gray-500"
                />
            </View>

            <View>
                <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Jumlah (Rp)</Text>
                <TextInput
                    value={amountValue}
                    onChangeText={setAmountValue}
                    keyboardType="numeric"
                    placeholder="50000"
                    className="w-full px-3 py-2.5 border-2 border-gray-300 dark:border-gray-600 focus:border-emerald-500 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 placeholder:dark:text-gray-500"
                />
            </View>

            <View className="flex-row gap-2 pt-2">
                <TouchableOpacity
                    onPress={() => updateIsFormOpen(false)}
                    className="flex-1 items-center px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg">
                    <Text className="font-medium text-gray-900 dark:text-white">Batal</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => {
                        addItem(dropdownValue as any, descValue, Number(amountValue));
                        updateIsFormOpen(false);
                        setDropdownValue('');
                        setDescValue('');
                        setAmountValue('');
                    }}
                    className="flex-1 items-center bg-emerald-600 dark:bg-emerald-500 px-4 py-2.5 rounded-lg">
                    <Text className="font-medium text-white">Simpan</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}