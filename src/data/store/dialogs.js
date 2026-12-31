// Hội thoại mẫu ở cửa hàng tiện lợi: ghép các câu trong phrases.js thành tình huống trọn vẹn.
// Mỗi dòng: [ai nói ('me' = nhân viên, 'guest' = khách), chữ Hán, pinyin, nghĩa].
export const DIALOGS = [
  {
    title: 'Mua cơm nắm, hâm nóng',
    lines: [
      ['me', '欢迎光临！', 'huān yíng guāng lín!', 'Xin chào quý khách!'],
      ['guest', '你好，这两个三角饭团多少钱？', 'nǐ hǎo, zhè liǎng ge sān jiǎo fàn tuán duō shao qián?', 'Chào bạn, hai cái cơm nắm này bao nhiêu tiền?'],
      ['me', '一共两千八百韩币。需要加热吗？', 'yí gòng liǎng qiān bā bǎi hán bì. xū yào jiā rè ma?', 'Tất cả 2.800 won. Anh/chị có cần hâm nóng không?'],
      ['guest', '要，谢谢。', 'yào, xiè xie', 'Có, cảm ơn.'],
      ['me', '好的，请稍等一下。', 'hǎo de, qǐng shāo děng yí xià', 'Vâng, xin chờ một chút.'],
      ['me', '让您久等了，小心烫。', 'ràng nín jiǔ děng le, xiǎo xīn tàng', 'Xin lỗi đã để anh/chị đợi, cẩn thận nóng.'],
      ['guest', '可以在这里吃吗？', 'kě yǐ zài zhè lǐ chī ma?', 'Ăn ở đây được không?'],
      ['me', '可以，您可以坐在那边吃。', 'kě yǐ, nín kě yǐ zuò zài nà biān chī', 'Được ạ, anh/chị ngồi ăn ở đằng kia nhé.'],
    ],
  },
  {
    title: 'Trả bằng Alipay bị lỗi',
    lines: [
      ['guest', '可以用支付宝吗？', 'kě yǐ yòng zhī fù bǎo ma?', 'Trả bằng Alipay được không?'],
      ['me', '可以，请出示付款码。', 'kě yǐ, qǐng chū shì fù kuǎn mǎ', 'Được ạ, xin mở mã thanh toán.'],
      ['guest', '好，在这里。', 'hǎo, zài zhè lǐ', 'Vâng, đây ạ.'],
      ['me', '不好意思，支付失败了，请再试一次。', 'bù hǎo yì si, zhī fù shī bài le, qǐng zài shì yí cì', 'Xin lỗi, thanh toán không được, xin thử lại một lần nữa.'],
      ['guest', '现在可以了吗？', 'xiàn zài kě yǐ le ma?', 'Giờ được chưa?'],
      ['me', '可以了。需要小票吗？', 'kě yǐ le. xū yào xiǎo piào ma?', 'Được rồi ạ. Anh/chị có lấy hóa đơn không?'],
      ['guest', '不用了，谢谢。', 'bú yòng le, xiè xie', 'Không cần đâu, cảm ơn.'],
      ['me', '谢谢，请慢走。', 'xiè xie, qǐng màn zǒu', 'Cảm ơn, anh/chị đi cẩn thận nhé.'],
    ],
  },
  {
    title: 'Mua thuốc lá nhưng thiếu giấy tờ',
    lines: [
      ['guest', '你好，我要一包香烟，左边第三个。', 'nǐ hǎo, wǒ yào yì bāo xiāng yān, zuǒ biān dì sān ge', 'Chào bạn, cho tôi một bao thuốc lá, cái thứ ba bên trái.'],
      ['me', '好的，请出示护照或外国人登录证。', 'hǎo de, qǐng chū shì hù zhào huò wài guó rén dēng lù zhèng', 'Vâng, xin cho xem hộ chiếu hoặc thẻ người nước ngoài.'],
      ['guest', '我没带护照，可以看照片吗？', 'wǒ méi dài hù zhào, kě yǐ kàn zhào piàn ma?', 'Tôi không mang hộ chiếu, xem ảnh chụp được không?'],
      ['me', '不好意思，照片不行，要看原件。', 'bù hǎo yì si, zhào piàn bù xíng, yào kàn yuán jiàn', 'Xin lỗi, ảnh chụp không được, phải xem bản gốc.'],
      ['guest', '我已经三十岁了！', 'wǒ yǐ jīng sān shí suì le!', 'Tôi ba mươi tuổi rồi mà!'],
      ['me', '真的不好意思，这是法律规定。', 'zhēn de bù hǎo yì si, zhè shì fǎ lǜ guī dìng', 'Thật sự xin lỗi, đây là quy định của pháp luật.'],
      ['guest', '好吧，我回去拿。', 'hǎo ba, wǒ huí qù ná', 'Thôi được, tôi về lấy.'],
      ['me', '谢谢您的理解。', 'xiè xie nín de lǐ jiě', 'Cảm ơn anh/chị đã thông cảm.'],
    ],
  },
  {
    title: 'Sữa chuối mua một tặng một',
    lines: [
      ['guest', '请问，香蕉牛奶在哪里？', 'qǐng wèn, xiāng jiāo niú nǎi zài nǎ lǐ?', 'Cho hỏi, sữa chuối ở đâu?'],
      ['me', '在冰箱里，我带您去。', 'zài bīng xiāng lǐ, wǒ dài nín qù', 'Ở trong tủ lạnh, để tôi dẫn anh/chị tới.'],
      ['guest', '谢谢，我要一个。', 'xiè xie, wǒ yào yí ge', 'Cảm ơn, tôi lấy một cái.'],
      ['me', '这个买一送一，您可以再拿一个。', 'zhè ge mǎi yī sòng yī, nín kě yǐ zài ná yí ge', 'Cái này mua một tặng một, anh/chị lấy thêm một cái nữa nhé.'],
      ['guest', '真的吗？太好了！', 'zhēn de ma? tài hǎo le!', 'Thật à? Tuyệt quá!'],
      ['me', '一共一千八百韩币。您刷卡还是付现金？', 'yí gòng yì qiān bā bǎi hán bì. nín shuā kǎ hái shi fù xiàn jīn?', 'Tất cả 1.800 won. Anh/chị quẹt thẻ hay trả tiền mặt?'],
      ['guest', '刷卡。', 'shuā kǎ', 'Quẹt thẻ.'],
    ],
  },
  {
    title: 'Nạp thẻ T-money',
    lines: [
      ['guest', '你好，我想充值交通卡。', 'nǐ hǎo, wǒ xiǎng chōng zhí jiāo tōng kǎ', 'Chào bạn, tôi muốn nạp tiền thẻ giao thông.'],
      ['me', '好的，您要充多少钱？', 'hǎo de, nín yào chōng duō shao qián?', 'Vâng, anh/chị nạp bao nhiêu?'],
      ['guest', '两万，可以刷卡吗？', 'liǎng wàn, kě yǐ shuā kǎ ma?', 'Hai mươi nghìn, quẹt thẻ được không?'],
      ['me', '不好意思，充值只能用现金。', 'bù hǎo yì si, chōng zhí zhǐ néng yòng xiàn jīn', 'Xin lỗi, nạp thẻ chỉ nhận tiền mặt.'],
      ['guest', '好，给你两万。', 'hǎo, gěi nǐ liǎng wàn', 'Được, gửi bạn hai mươi nghìn.'],
      ['me', '请把卡放在这里。', 'qǐng bǎ kǎ fàng zài zhè lǐ', 'Xin đặt thẻ lên đây.'],
      ['me', '充好了，请拿好您的卡。', 'chōng hǎo le, qǐng ná hǎo nín de kǎ', 'Nạp xong rồi, anh/chị cầm thẻ nhé.'],
    ],
  },
]
