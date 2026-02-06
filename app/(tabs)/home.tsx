import 'react-native-reanimated'
import React, { useState } from 'react'
import { View, Text, Image, ScrollView, Pressable } from 'react-native'
import {
    Plus, ArrowDownLeft, ArrowUpRight, Mail, Eye, EyeOff, Apple, Smartphone, Play, Calendar, Zap, Grid, Ticket,
    Volume2, MessageCircle, ShieldCheck, ChevronRight, Search, MapPin,
} from 'lucide-react-native'
export default function Home() {
    const [lihatSaldo, setLihatSaldo] = useState(true)

    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{ height: 260, backgroundColor: '#4597ea' }} />
            <View style={{ backgroundColor: '#F5F6F8', marginTop: -30, minHeight: 800 }} />

            <View style={{ position: 'absolute', top: 20, left: 16, right: 16, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Image source={require('../../assets/images/Dana.png')} style={{ width: 45, height: 45 }} />
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Text style={{ fontSize: 20, color: '#fff', fontWeight: '600' }}>
                        {lihatSaldo ? 'Rp 1.500' : '•••••'}
                    </Text>
                    <Pressable onPress={() => setLihatSaldo(!lihatSaldo)}>
                        {lihatSaldo ? <Eye size={18} color="#fff" /> : <EyeOff size={18} color="#fff" />}
                    </Pressable>
                </View>
            </View>

            <View style={{ position: 'absolute', top: 80, left: 0, right: 0, flexDirection: 'row', gap: 35, justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ alignItems: 'center', gap: 5 }}>
                    <Pressable style={{ width: 48, height: 48, borderRadius: 14, borderWidth: 2, borderColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center' }}>
                        <Plus size={20} color="#fff" strokeWidth={4} />
                    </Pressable>
                    <Text style={{ fontSize: 12, color: '#fff' }}>Top Up</Text>
                </View>

                <View style={{ alignItems: 'center', gap: 5 }}>
                    <Pressable style={{ width: 48, height: 48, borderRadius: 14, borderWidth: 2, borderColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center' }}>
                        <ArrowDownLeft size={20} color="#fff" strokeWidth={4} />
                    </Pressable>
                    <Text style={{ fontSize: 12, color: '#fff' }}>Request</Text>
                </View>

                <View style={{ alignItems: 'center', gap: 5 }}>
                    <Pressable style={{ width: 48, height: 48, borderRadius: 14, borderWidth: 2, borderColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center' }}>
                        <ArrowUpRight size={20} color="#fff" strokeWidth={4} />
                    </Pressable>
                    <Text style={{ fontSize: 12, color: '#fff' }}>Send</Text>
                </View>

                <View style={{ alignItems: 'center', gap: 5 }}>
                    <Pressable style={{ width: 48, height: 48, borderRadius: 14, borderWidth: 2, borderColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center' }}>
                        <Mail size={20} color="#fff" strokeWidth={4} />
                    </Pressable>
                    <Text style={{ fontSize: 12, color: '#fff' }}>Inbox</Text>
                </View>
            </View>

            {/* DANA DEALS */}
            <View style={{ position: 'absolute', top: 170, left: 16, right: 16, backgroundColor: '#fff', borderRadius: 18, padding: 16 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 25 }}>
                    <View style={{ width: '22%', alignItems: 'center' }}>
                        <Ticket size={35} color="#f59e0b" />
                    </View>
                    <View>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: '#000' }}>DANA Deals</Text>
                        <Text style={{ fontSize: 12, color: '#f59e0b' }}>Dapatkan promo menarik!</Text>
                    </View>
                    <View style={{ paddingLeft: 35 }}>
                        <Pressable style={{ backgroundColor: '#4597ea', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, }}>
                            <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>SERBU!</Text>
                        </Pressable>
                    </View>
                </View>

                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
  <View style={{ width: '24%', alignItems: 'center', marginBottom: 16 }}>
    <Image source={require('../../assets/images/apple.png')} style={{ width: 42, height: 42, borderRadius: 24, marginBottom: 6 }} />
    <Text style={{ fontWeight: '600', fontSize: 12, textAlign: 'center', height: 32 }}>Apple zone</Text>
  </View>
  <View style={{ width: '24%', alignItems: 'center', marginBottom: 16 }}>
    <Image source={require('../../assets/images/play.png')} style={{ width: 42, height: 42, borderRadius: 24, marginBottom: 6 }} />
    <Text style={{ fontWeight: '600', fontSize: 12, textAlign: 'center', height: 32 }}>PlayStore +</Text>
  </View>
  <View style={{ width: '24%', alignItems: 'center', marginBottom: 16 }}>
    <Image source={require('../../assets/images/reward.png')} style={{ width: 42, height: 42, borderRadius: 24, marginBottom: 6 }} />
    <Text style={{ fontWeight: '600', fontSize: 12, textAlign: 'center', height: 32 }}>A+ Reward</Text>
  </View>
  <View style={{ width: '24%', alignItems: 'center', marginBottom: 16 }}>
    <Image source={require('../../assets/images/kalender.png')} style={{ width: 42, height: 42, marginBottom: 6 }} />
    <Text style={{ fontWeight: '600', fontSize: 12, textAlign: 'center', height: 32 }}>Pay Installt</Text>
  </View>
  <View style={{ width: '24%', alignItems: 'center' }}>
    <Image source={require('../../assets/images/lampu.png')} style={{ width: 42, height: 42, borderRadius: 24, marginBottom: 6 }} />
    <Text style={{ fontWeight: '600', fontSize: 12, textAlign: 'center', height: 32 }}>Electricity</Text>
  </View>
  <View style={{ width: '24%', alignItems: 'center' }}>
    <Image source={require('../../assets/images/maps.jpeg')} style={{ width: 42, height: 42, marginBottom: 6 }} />
    <Text style={{ fontWeight: '600', fontSize: 12, textAlign: 'center', height: 32 }}>Electricity</Text>
  </View>
</View>

            </View>

            <View style={{ position: 'absolute', top: 450, left: 16, right: 16, backgroundColor: '#fff', borderRadius: 18, padding: 16, gap: 8 }}>

                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center' }}>
                            <MessageCircle size={18} color="#fff" strokeWidth={2.5} />
                        </View>
                        <Text style={{ fontSize: 14, color: '#111' }}>Feed hi 👋, ready to explore?</Text>
                    </View>
                    <Volume2 size={18} color="#3b82f6" />
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center' }}>
                            <MessageCircle size={18} color="#fff" strokeWidth={2.5} />
                        </View>
                        <Text style={{ fontSize: 14, color: '#111' }}>Feed give a 💬, ❤️, 🎁 to spread joy!</Text>
                    </View>
                    <Volume2 size={18} color="#3b82f6" />
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center' }}>
                            <MessageCircle size={18} color="#fff" strokeWidth={2.5} />
                        </View>
                        <Text style={{ fontSize: 14, color: '#111' }}>Feed connect with trusted connection!</Text>
                    </View>
                    <Volume2 size={18} color="#3b82f6" />
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center' }}>
                            <MessageCircle size={18} color="#fff" strokeWidth={2.5} />
                        </View>
                        <Text style={{ fontSize: 14, color: '#111' }}>Feed come on in for the latest updates!</Text>
                    </View>
                    <Volume2 size={18} color="#3b82f6" />
                </View>

            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator style={{ position: 'absolute', top: 640, left: 16, right: 16, flexDirection: 'row', gap: 12 }}>
                <View style={{ flexDirection: 'row', gap: 16 }}>
                    <Image source={require('../../assets/images/poster1.jpeg')} style={{ width: 300, height: 180, marginTop: 16, borderRadius: 13 }} />
                    <Image source={require('../../assets/images/poster2.jpeg')} style={{ width: 350, height: 180, marginTop: 16, borderRadius: 13 }} />
                    <Image source={require('../../assets/images/poster3.jpeg')} style={{ width: 350, height: 180, marginTop: 16, borderRadius: 13 }} />
                </View>
            </ScrollView>

            <View style={{ position: 'absolute', top: 850, left: 16, right: 16, backgroundColor: '#fff', borderRadius: 18, overflow: 'hidden' }}>
                <Pressable style={{ backgroundColor: '#1d7df2', paddingVertical: 12, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <ShieldCheck size={18} color="#fff" />
                        <Text style={{ color: '#fff', fontSize: 14, fontWeight: '600' }}>4 activities protected!</Text>
                    </View>
                    <ChevronRight size={18} color="#fff" />
                </Pressable>
                <View style={{ padding: 14 }}>
                    <View style={{ height: 36, borderRadius: 10, backgroundColor: '#e8e8e8', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, marginBottom: 14 }}>
                        <Search size={16} color="#6b7280" />
                        <Text style={{ marginLeft: 8, color: '#6b7280', fontSize: 13 }}>
                            Type suspicious contact
                        </Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                            <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#e0f2fe', alignItems: 'center', justifyContent: 'center' }}>
                                <ShieldCheck size={18} color="#1d7df2" />
                            </View>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: '#1d7df2' }}>DANA PROTECTION</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                            <View style={{ backgroundColor: '#1d7df2', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 }}>
                                <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>40%</Text>
                            </View>
                            <Pressable style={{ borderWidth: 1, borderColor: '#1d7df2', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 }}>
                                <Text style={{ color: '#1d7df2', fontSize: 12, fontWeight: '600' }}>UPGRADE</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </View>

            <View style={{ position: 'absolute', top: 1020, left: 16, right: 16, backgroundColor: '#fff', borderRadius: 18, padding: 16 }}>
                {/* HEADER */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <View>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: '#000' }}>DANA Deals</Text>
                        <Text style={{ fontSize: 12, color: '#6b7280' }}>Best vouchers around your area!</Text>
                    </View>
                    <Pressable style={{ borderWidth: 1, borderColor: '#3b82f6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 }}>
                        <Text style={{ color: '#3b82f6', fontSize: 12, fontWeight: '600' }}>EXPLORE</Text>
                    </Pressable>
                </View>

                <ScrollView horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{}}>
                    <View style={{ flexDirection: 'row', gap: 12 }}>

                        <View style={{ flexDirection: 'row' }}>

                            <View style={{ flexDirection: 'row' }}>
                                {/* CARD MERAH */}
                                <View style={{ flex: 1, backgroundColor: '#dc2626', borderTopLeftRadius: 16, borderBottomLeftRadius: 16, padding: 12, position: 'relative' }}>
                                    {/* DISCOUNT NOTE */}
                                    <View style={{ position: 'absolute', top: -7, left: 12, backgroundColor: '#16a34a', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 }}>
                                        <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>-20%</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                                        {/* LOGO */}
                                        <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
                                            <Image source={require('../../assets/images/superindo.png')} style={{ width: 32, height: 32, resizeMode: 'contain' }} />
                                        </View>
                                        {/* TEXT */}
                                        <View>
                                            <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>SuperIndo</Text>
                                            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700', marginVertical: 2 }}>Rp10.000</Text>
                                            <Text style={{ color: '#fee2e2', fontSize: 11 }}>Shopping Voucher</Text>
                                        </View>

                                    </View>
                                </View>
                                {/* CARD PUTIH */}
                                <View style={{ width: 100, backgroundColor: '#fff', borderTopRightRadius: 16, borderBottomRightRadius: 16, alignItems: 'center', justifyContent: 'center', padding: 8, borderWidth: 1, borderColor: '#a1a1a1', marginRight: 10 }}>
                                    <Text style={{ fontSize: 16, fontWeight: '700', color: '#2563eb' }}>Rp8.000</Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 }}>
                                        <MapPin size={14} color="#ff0000" />
                                        <Text style={{ fontSize: 13, color: '#000000' }}>1.3 km</Text>
                                    </View>
                                </View>


                                {/* CARD MERAH */}
                                <View style={{ flex: 1, backgroundColor: '#0099ff', borderTopLeftRadius: 16, borderBottomLeftRadius: 16, padding: 12, position: 'relative' }}>
                                    {/* DISCOUNT NOTE */}
                                    <View style={{ position: 'absolute', top: -7, left: 12, backgroundColor: '#16a34a', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 }}>
                                        <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>-20%</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                                        {/* LOGO */}
                                        <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
                                            <Image source={require('../../assets/images/familymart.jpg')} style={{ width: 32, height: 32, resizeMode: 'contain' }} />
                                        </View>
                                        {/* TEXT */}
                                        <View>
                                            <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>FamilyMart</Text>
                                            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700', marginVertical: 2 }}>Rp10.000</Text>
                                            <Text style={{ color: '#fee2e2', fontSize: 11 }}>Shopping Voucher</Text>
                                        </View>

                                    </View>
                                </View>
                                {/* CARD PUTIH */}
                                <View style={{ width: 100, backgroundColor: '#fff', borderTopRightRadius: 16, borderBottomRightRadius: 16, alignItems: 'center', justifyContent: 'center', padding: 8, borderWidth: 1, borderColor: '#a1a1a1' }}>
                                    <Text style={{ fontSize: 16, fontWeight: '700', color: '#2563eb' }}>Rp8.000</Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 }}>
                                        <MapPin size={14} color="#ff0000" />
                                        <Text style={{ fontSize: 13, color: '#000000' }}>1.3 km</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>

            <View style={{ position: 'absolute', top: 1190, marginBottom: 50, left: 16, right: 16, backgroundColor: '#fff', borderRadius: 16, padding: 16 }}>
                {/* HEADER */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <View>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: '#000' }}>What’s New</Text>
                        <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
                            The best news of the week!
                        </Text>
                    </View>
                    <Pressable style={{ borderWidth: 1, borderColor: '#3b82f6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 }}>
                        <Text style={{ color: '#3b82f6', fontSize: 12, fontWeight: '600' }}>VIEW ALL</Text>
                    </Pressable>
                </View>
                {/* ITEM 1 */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#e0f2fe', alignItems: 'center', justifyContent: 'center' }}>
                        <Image source={require('../../assets/images/gembok.png')} style={{ width: 26, height: 26, resizeMode: 'contain' }} />
                    </View>
                    <View>
                        <Text style={{ fontSize: 13, fontWeight: '600', color: '#000' }}>
                            Jaminan 100% Uang Kembali
                        </Text>
                        <Text style={{ fontSize: 12, color: '#6b7280' }}>
                            #AmanDariBadman
                        </Text>
                    </View>
                </View>
                {/* ITEM 2 */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#e0f2fe', alignItems: 'center', justifyContent: 'center' }}>
                        <Image source={require('../../assets/images/mobil.png')} style={{ width: 26, height: 26, resizeMode: 'contain' }} />
                    </View>
                    <View>
                        <Text style={{ fontSize: 13, fontWeight: '600', color: '#000' }}>
                            Posko Bantuan Keliling
                        </Text>
                        <Text style={{ fontSize: 12, color: '#6b7280' }}>
                            Nikmatin layanan prioritas buatmu
                        </Text>
                    </View>
                </View>
                {/* ITEM 3 */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#e0f2fe', alignItems: 'center', justifyContent: 'center' }}>
                        <Image source={require('../../assets/images/ombak.png')} style={{ width: 26, height: 26, resizeMode: 'contain' }} />
                    </View>
                    <View>
                        <Text style={{ fontSize: 13, fontWeight: '600', color: '#000' }}>
                            Main Game Ocean Buddy
                        </Text>
                        <Text style={{ fontSize: 12, color: '#6b7280' }}>
                            Bantu Lindungi Hiu Paus Yuk!
                        </Text>
                    </View>
                </View>
            </View>

        </ScrollView>
    )
}
