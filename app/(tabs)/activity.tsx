import React from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { Search, ChevronLeft, Download } from 'lucide-react-native'
import { useRouter } from 'expo-router'

export default function Activity() {
    const router = useRouter()

    return (
        <ScrollView
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{ paddingBottom: 200 }}
>
            {/* HEADER (BIRU ONLY) */}
            <View style={{ height: 160, backgroundColor: '#4597ea' }} />

            {/* BODY BACKGROUND (ABU ONLY) */}
            <View style={{ backgroundColor: '#F5F6F8', marginTop: -20, minHeight: 800 }} />

            {/* HEADER CONTENT */}
            <View style={{ position: 'absolute', top: 40, left: 16, right: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>


                {/* LEFT */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <Pressable onPress={() => router.back()}>
                        <ChevronLeft size={26} color="#fff" />
                    </Pressable>
                    <Text style={{ fontSize: 18, fontWeight: '700', color: '#fff', textAlign: 'center' }}>
                        Activity
                    </Text>
                </View>

                {/* RIGHT */}
                <Pressable>
                    <Download size={22} color="#fff" />
                </Pressable>
            </View>

            {/* CONTENT */}
            <View style={{ position: 'absolute', top: 85, left: 16, right: 16 }}>

                {/* SEARCH */}
                <View style={{ height: 40, borderRadius: 8, backgroundColor: '#ffffff', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginBottom: 8 }}>
                    <Search size={18} color="#4597ea" />
                    <Text style={{ marginLeft: 8, fontSize: 13, color: '#9ca3af' }}>
                        Search bill payment
                    </Text>
                </View>

                {/* ACTIVITY CARD */}
                <View style={{backgroundColor: '#fff', borderRadius: 16, padding: 14, gap: 14, top: 25 }}>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#000' }}>Transfer Masuk</Text>
                            <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>12 Feb 2026 · 10:12</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#16a34a' }}>+Rp300.000</Text>
                            <Text style={{ fontSize: 12, color: '#16a34a', marginTop: 2 }}>Berhasil</Text>
                        </View>
                    </View>

                    <View style={{ height: 1, backgroundColor: '#e5e7eb' }} />

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#000' }}>Pembayaran Merchant</Text>
                            <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>12 Feb 2026 · 09:40</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#ef4444' }}>-Rp45.000</Text>
                            <Text style={{ fontSize: 12, color: '#ef4444', marginTop: 2 }}>Berhasil</Text>
                        </View>
                    </View>

                    <View style={{ height: 1, backgroundColor: '#e5e7eb' }} />

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#000' }}>Top Up Saldo</Text>
                            <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>11 Feb 2026 · 22:18</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#16a34a' }}>+Rp500.000</Text>
                            <Text style={{ fontSize: 12, color: '#16a34a', marginTop: 2 }}>Berhasil</Text>
                        </View>
                    </View>

                    <View style={{ height: 1, backgroundColor: '#e5e7eb' }} />

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#000' }}>Transfer Keluar</Text>
                            <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>11 Feb 2026 · 20:01</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#ef4444' }}>-Rp150.000</Text>
                            <Text style={{ fontSize: 12, color: '#ef4444', marginTop: 2 }}>Berhasil</Text>
                        </View>
                    </View>

                    <View style={{ height: 1, backgroundColor: '#e5e7eb' }} />

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#000' }}>Cashback Promo</Text>
                            <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>10 Feb 2026 · 18:44</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#16a34a' }}>+Rp20.000</Text>
                            <Text style={{ fontSize: 12, color: '#16a34a', marginTop: 2 }}>Berhasil</Text>
                        </View>
                    </View>

                    <View style={{ height: 1, backgroundColor: '#e5e7eb' }} />

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#000' }}>Pembelian Pulsa</Text>
                            <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>10 Feb 2026 · 16:09</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#ef4444' }}>-Rp25.000</Text>
                            <Text style={{ fontSize: 12, color: '#ef4444', marginTop: 2 }}>Berhasil</Text>
                        </View>
                    </View>

                    <View style={{ height: 1, backgroundColor: '#e5e7eb' }} />

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#000' }}>Refund</Text>
                            <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>09 Feb 2026 · 21:55</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#16a34a' }}>+Rp60.000</Text>
                            <Text style={{ fontSize: 12, color: '#16a34a', marginTop: 2 }}>Berhasil</Text>
                        </View>
                    </View>

                </View>


            </View>

            <View style={{ height: 5 }} />

        </ScrollView>
    )
}
