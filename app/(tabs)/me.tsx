import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native'
import React from 'react'

export default function WalletHeader() {
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}  // ⬅️ PENTING
        >
            <View style={{ backgroundColor: '#4597ea', padding: 20, height: 230 }}>

                {/* TOGGLE */}
                <View style={{ flexDirection: 'row', backgroundColor: '#1565C0', borderRadius: 20, alignSelf: 'center', marginBottom: 30, marginTop: 20 }}>
                    <View style={{ paddingVertical: 6, paddingHorizontal: 20, backgroundColor: '#73b7ee', borderRadius: 20 }}>
                        <Text style={{ color: '#fff', fontWeight: '600' }}>Personal</Text>
                    </View>
                    <View style={{ paddingVertical: 6, paddingHorizontal: 20 }}>
                        <Text style={{ color: '#E3F2FD', fontWeight: '600' }}>Business</Text>
                    </View>
                </View>

                {/* PROFILE ROW */}
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ borderRadius: 28, overflow: 'hidden', marginRight: 14 }}>
                        <Image source={require('../../assets/images/user.jpeg')} style={{ width: 60, height: 60 }} />
                    </View>
                    {/* INFO */}
                    <View style={{ flex: 1 }}>
                        <Text style={{ color: '#E3F2FD', fontSize: 16, fontWeight: '600', marginBottom: 6 }}>
                            Keyza Maulidya
                        </Text>
                        <Text style={{ color: '#E3F2FD', fontSize: 16, fontWeight: '600', marginBottom: 6 }}>
                            08••••••51
                        </Text>
                        <View style={{ flexDirection: 'row', gap: 8 }}>
                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#BBDEFB' }}>
                                <Text style={{ color: '#E3F2FD', fontSize: 12, fontWeight: '600' }}>
                                    MY QR
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: '#1976D2' }}>
                                <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>
                                    Xtra Protection
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    {/* ARROW */}
                    <Text style={{ color: '#E3F2FD', fontSize: 22, marginLeft: 8 }}>
                        ›
                    </Text>
                </View>
                {/* PAYMENT METHOD TITLE */}
                  <View style={{
                minHeight: 850   // ⬅️ KUNCI UTAMA
                    }}>

                    {/* MENU ICON */}
                    <View style={{ backgroundColor: '#fff', borderRadius: 16, marginTop: 16, padding: 10 }}>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                            <Image source={require('../../assets/images/ktp.png')} style={{ width: 100, height: 60, borderRadius: 24, marginBottom: 6 }} />
                            <View style={{ top: 8 }}>
                                <Text style={{ color: '#808080', fontSize: 12 }}>Status DANA Premium</Text>
                                <Text style={{ color: '#e92d2d', fontSize: 17, fontWeight: 700 }}>DANA Premium Failed</Text>
                            </View>
                            <Text style={{ color: '#808080', fontSize: 40, marginLeft: 25 }}>
                                ›
                            </Text>
                        </View>
                    </View>
                </View>

                {/* PAYMENT METHOD TITLE */}
                <View style={{ position: 'absolute', top: 280, left: 16, right: 16 }}>
                    {/* MENU ICON */}
                    <View style={{ backgroundColor: '#fff', borderRadius: 16, marginTop: 16, paddingVertical: 16 }}>
                        {/* BANNER */}
                        <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
                            <Image source={require('../../assets/images/gambar1.png')} style={{ width: '100%', height: 64, borderRadius: 12, resizeMode: 'cover' }} />
                        </View>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>

                            <View style={{ width: '33.33%', alignItems: 'center', marginBottom: 16 }}>
                                <Image source={require('../../assets/images/danabiru.png')} style={{ width: 42, height: 42, borderRadius: 24, marginBottom: 6 }} />
                                <Text style={{ fontWeight: '600' }}>Balance</Text>
                                <Text style={{ color: '#4597ea', fontSize: 12 }}>Rp1.500</Text>
                            </View>

                            <View style={{ width: '33.33%', alignItems: 'center', marginBottom: 16 }}>
                                <Image source={require('../../assets/images/plus.png')} style={{ width: 42, height: 42, borderRadius: 24, marginBottom: 6 }} />
                                <Text style={{ fontWeight: '600' }}>DANA+</Text>
                                <Text style={{ color: '#4597ea', fontSize: 12 }}>Daily Reward!</Text>
                            </View>

                            <View style={{ width: '33.33%', alignItems: 'center', marginBottom: 16 }}>
                                <Image source={require('../../assets/images/panah.png')} style={{ width: 42, height: 42, borderRadius: 24, marginBottom: 6 }} />
                                <Text style={{ fontWeight: '600' }}>DANA Goals</Text>
                                <Text style={{ color: '#4597ea', fontSize: 12 }}>Create goals!</Text>
                            </View>

                            <View style={{ width: '33.33%', alignItems: 'center' }}>
                                <Image source={require('../../assets/images/family.png')} style={{ width: 42, height: 42, borderRadius: 24, marginBottom: 6 }} />
                                <Text style={{ fontWeight: '600' }}>Family Account</Text>
                                <Text style={{ color: '#4597ea', fontSize: 12 }}>Lets Activate!</Text>
                            </View>

                            <View style={{ width: '33.33%', alignItems: 'center' }}>
                                <Image source={require('../../assets/images/emas.png')} style={{ width: 42, height: 42, borderRadius: 24, marginBottom: 6 }} />
                                <Text style={{ fontWeight: '600' }}>eMas</Text>
                                <Text style={{ color: '#4597ea', fontSize: 12 }}>Start Investing</Text>
                            </View>
                        </View>

                        <View style={{ height: 1, backgroundColor: '#dcdcdc', marginTop: 16, marginHorizontal: 16 }} />
                        <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}>

                            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: 24 }}>
                                <View style={{ width: 35, height: 35, borderRadius: 14, backgroundColor: '#E8F5E9', alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
                                    <Text style={{ color: '#4CAF50', fontSize: 22 }}>↓</Text>
                                </View>
                                <View>
                                    <Text style={{ color: '#999', fontSize: 15 }}>Income</Text>
                                    <Text style={{ fontWeight: '600' }}>Rp0</Text>
                                </View>
                            </View>
                            <View style={{ width: 1, backgroundColor: '#dcdcdc', alignSelf: 'stretch' }} />
                            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: 24 }}>
                                <View style={{ width: 35, height: 35, borderRadius: 14, backgroundColor: '#FFF3E0', alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
                                    <Text style={{ color: '#FF9800', fontSize: 22 }}>↑</Text>
                                </View>
                                <View>
                                    <Text style={{ color: '#999', fontSize: 15 }}>Expense</Text>
                                    <Text style={{ fontWeight: '600' }}>Rp0</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={{ backgroundColor: '#fff', borderRadius: 16, marginTop: 16, position: 'absolute', top: 675, left: 16, right: 16 }}>

                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                        <Image source={require('../../assets/images/dokumen.png')} style={{ width: 22, height: 22, marginRight: 14 }} />
                        <Text style={{ flex: 1, fontWeight: '500' }}>My Bills</Text>
                        <Text style={{ color: '#bbb', fontSize: 18 }}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                        <Image source={require('../../assets/images/diskon.png')} style={{ width: 22, height: 22, marginRight: 14 }} />
                        <Text style={{ flex: 1, fontWeight: '500' }}>Voucher Promo</Text>
                        <Text style={{ color: '#bbb', fontSize: 18 }}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                        <Image source={require('../../assets/images/pengaturan.png')} style={{ width: 22, height: 22, marginRight: 14 }} />
                        <Text style={{ flex: 1, fontWeight: '500' }}>Settings</Text>
                        <Text style={{ color: '#bbb', fontSize: 18 }}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                        <Image source={require('../../assets/images/warning.png')} style={{ width: 22, height: 22, marginRight: 14 }} />
                        <Text style={{ flex: 1, fontWeight: '500' }}>General Info</Text>
                        <Text style={{ color: '#bbb', fontSize: 18 }}>›</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 }}>
                        <Image source={require('../../assets/images/james.jpeg')} style={{ width: 26, height: 26, borderRadius: 13, marginRight: 14 }} />
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontWeight: '500' }}>DIANA is here to help!</Text>
                            <Text style={{ fontSize: 12, color: '#999' }}>Let's chat if you need assistance.</Text>
                        </View>
                        <Text style={{ color: '#bbb', fontSize: 18 }}>›</Text>
                    </TouchableOpacity>

                    {/* LOGOUT */}
                    <TouchableOpacity
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            paddingHorizontal: 16,
                            paddingVertical: 16
                        }}
                    >
                        {/* ICON */}
                        <View
                            style={{
                                width: 22,
                                height: 22,
                                borderRadius: 11,
                                backgroundColor: '#FEE2E2',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: 14
                            }}
                        >
                            <Text style={{ color: '#EF4444', fontSize: 14 }}>⎋</Text>
                        </View>

                        {/* TEXT */}
                        <Text
                            style={{
                                flex: 1,
                                fontSize: 15,
                                fontWeight: '600',
                                color: '#EF4444'
                            }}
                        >
                            Logout
                        </Text>
                    </TouchableOpacity>

                </View>
            </View>
        </ScrollView>
    )
}
