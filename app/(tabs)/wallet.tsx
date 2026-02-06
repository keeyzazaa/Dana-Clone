import 'react-native-reanimated'
import React, { useState } from 'react'
import { Alert, TextInput } from 'react-native'
import { View, Text, ScrollView, Pressable, Image, TouchableOpacity } from 'react-native'
import { ShieldCheck, Plus, Search } from 'lucide-react-native'

export default function Wallet() {
    const [nama, setNama] = useState('')
const [nominal, setNominal] = useState('')
    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{ height: 180, backgroundColor: '#4597ea' }} />
            <View style={{ backgroundColor: '#F5F6F8', marginTop: -30, minHeight: 800 }} />

            <View style={{ position: 'absolute', top: 65, left: 16, right: 16, flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
                    <ShieldCheck size={22} color="#fff" />
                    <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>DANA PROTECTION</Text>
                </View>

                <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>Wallet</Text>

                <Pressable style={{ marginLeft: 'auto' }}>
                    <Plus size={22} color="#fff" />
                </Pressable>
            </View>

            <View style={{ position: 'absolute', top: 125, left: 16, right: 16, height: 42, backgroundColor: '#fff', borderRadius: 12, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }}>
                <Search size={16} color="#9ca3af" />
                <Text style={{ marginLeft: 8, fontSize: 13, color: '#9ca3af' }}>Looking for something in wallet?</Text>
            </View>

            <View style={{
                            minHeight: 280   // ⬅️ KUNCI UTAMA
                                }}></View>
            <View style={{ position: 'absolute', top: 170, left: 16, right: 16, marginTop: 24, paddingHorizontal: 20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#888' }}>
                    PAYMENT METHOD
                </Text>

                <Text style={{ fontSize: 14, fontWeight: '600', color: '#888' }}>
                    1 CARD
                </Text>
                </View>
                <View style={{ borderRadius: 20, overflow: 'hidden', backgroundColor: '#fff' }}>
                    {/* BAGIAN BIRU (ATAS) */}
                    <View style={{ height: 70, backgroundColor: '#4597ea', padding: 16 }}>
                        <Image source={require('../../assets/images/Dana.png')} style={{ width: 55, height: 55 }} />
                    </View>
                    {/* BAGIAN PUTIH (BAWAH) */}
                    <View style={{ padding: 20 }}>
                        <View>
                            <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 6 }}>
                                Save your bank cards!
                            </Text>
                            <Text style={{ fontSize: 14, color: '#666', maxWidth: 220 }}>
                                Transaction just become more less hassle.
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={{ width: 80, top: 10, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#4FA3E3', backgroundColor: '#fff' }}>
                            <Text style={{ color: '#4FA3E3', fontSize: 16, fontWeight: '600', marginRight: 4 }}>+</Text>
                            <Text style={{ color: '#4FA3E3', fontSize: 14, fontWeight: '600' }}>ADD</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <View style={{ position: 'absolute', top: 430, left: 16, right: 16, marginTop: 24, paddingHorizontal: 20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#888' }}>
                    INVESMENT
                </Text>

                <Text style={{ fontSize: 14, fontWeight: '600', color: '#888' }}>
                    2 CARD
                </Text>
            </View>
                <View style={{ borderRadius: 20, overflow: 'hidden', backgroundColor: '#fff' }}>
                    {/* BAGIAN BIRU (ATAS) */}
                    <View style={{ height: 70, backgroundColor: '#4597ea', padding: 16 }}>
                        <Image source={require('../../assets/images/Dana.png')} style={{ width: 55, height: 55 }} />
                    </View>
                    {/* BAGIAN PUTIH (BAWAH) */}
                    <View style={{ padding: 20 }}>
                        <View>
                            <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 6 }}>
                                It's time to invest!
                            </Text>
                            <Text style={{ fontSize: 14, color: '#666', maxWidth: 220 }}>
                                Start investing even from a small amount.
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={{ width: 80, top: 10, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#4FA3E3', backgroundColor: '#fff' }}>
                            <Text style={{ color: '#4FA3E3', fontSize: 16, fontWeight: '600', marginRight: 4 }}>+</Text>
                            <Text style={{ color: '#4FA3E3', fontSize: 14, fontWeight: '600' }}>ADD</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <View style={{ position: 'absolute', top: 690, left: 16, right: 16, marginTop: 24, paddingHorizontal: 20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#888' }}>
                   Voucher & Ticket
                </Text>

                <Text style={{ fontSize: 14, fontWeight: '600', color: '#888' }}>
                    2 NEWS ITEMS
                </Text>
                </View>
                <View style={{ borderRadius: 20, overflow: 'hidden', backgroundColor: '#fff' }}>
                    {/* BAGIAN BIRU (ATAS) */}
                    <View style={{ height: 70, backgroundColor: '#4597ea', padding: 16 }}>
                        <Image source={require('../../assets/images/Dana.png')} style={{ width: 55, height: 55 }} />
                    </View>
                    {/* BAGIAN PUTIH (BAWAH) */}
                    <View style={{ padding: 20 }}>
                        <View>
                            <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 6 }}>
                                Voucher & Ticket
                            </Text>
                            <Text style={{ fontSize: 14, color: '#666', maxWidth: 220 }}>
                                Also find your voucher & travel ticket here.
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={{ width: 110, top: 10, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#4FA3E3', backgroundColor: '#fff' }}>
                            <Text style={{ color: '#4FA3E3', fontSize: 16, fontWeight: '600', marginRight: 4 }}>PURCHASE</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

<View style={{ position: 'absolute', top: 980, left: 16, right: 16, paddingHorizontal: 20 }}>
    <View style={{ borderRadius: 20, backgroundColor: '#fff', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 12 }}>
            Transfer Dana
        </Text>

        {/* INPUT NAMA */}
        <TextInput
            value={nama}
            onChangeText={setNama}
            placeholder="Nama Penerima"
            style={{
                height: 44,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#e5e7eb',
                paddingHorizontal: 12,
                fontSize: 14,
                marginBottom: 10
            }}
        />

        {/* INPUT NOMINAL */}
        <TextInput
            value={nominal}
            onChangeText={setNominal}
            placeholder="Nominal"
            keyboardType="numeric"
            style={{
                height: 44,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#e5e7eb',
                paddingHorizontal: 12,
                fontSize: 14,
                marginBottom: 16
            }}
        />

        {/* BUTTON */}
        <Pressable
            onPress={() =>
                Alert.alert(
                    'Transfer Berhasil',
                    `Nama: ${nama}\nNominal: Rp ${nominal}`
                )
            }
            style={{
                height: 44,
                borderRadius: 14,
                backgroundColor: '#4597ea',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <Text style={{ color: '#fff', fontSize: 15, fontWeight: '600' }}>
                Kirim Sekarang
            </Text>
        </Pressable>
    </View>
</View>

        </ScrollView>
    )
}
