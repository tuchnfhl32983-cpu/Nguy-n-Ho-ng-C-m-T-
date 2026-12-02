import React, { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/hanoiData';

export const HanoiQuiz: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  const getRankInfo = (finalScore: number) => {
    if (finalScore === 5) {
      return {
        title: 'Thổ địa Hà Thành đích thực',
        message: 'Xuất sắc! Bạn nắm vững cả địa danh lịch sử lẫn tinh hoa ẩm thực nghìn năm của Thủ đô Hà Nội.',
      };
    }
    if (finalScore >= 3) {
      return {
        title: 'Nhà thám hiểm văn hóa tài ba',
        message: 'Rất tốt! Bạn đã hiểu khá sâu về Hà Nội — hãy mở thêm góc nhìn 3D ở trên để khám phá trọn vẹn 100% nhé.',
      };
    }
    return {
      title: 'Du khách mới đầy nhiệt huyết',
      message: 'Khởi đầu thú vị! Hãy đọc lại phần Lịch sử & Đặc sản trong từng thẻ địa danh rồi thử sức lại lần nữa nhé.',
    };
  };

  const rank = getRankInfo(score);

  return (
    <section id="tro-choi" className="py-14 sm:py-20 border-b border-[#E4DDD1]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
            03. Mini-game tương tác
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1F1A17] tracking-tight mb-3" style={{ textWrap: 'balance' }}>
            Thử Tài Thổ Địa Hà Nội
          </h2>
          <p className="text-sm sm:text-base text-[#4A423C]">
            Trả lời nhanh 5 câu hỏi trắc nghiệm về các địa danh lịch sử và món ngon đặc sản để nhận danh hiệu Thổ địa Hà Thành.
          </p>
        </div>

        <div className="bg-white border border-[#E4DDD1] rounded-xl p-6 sm:p-8">
          {!completed ? (
            <div>
              {/* Quiz Progress Header */}
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#F0EAE0]">
                <div className="text-sm font-semibold text-[#1F1A17] tabular-nums">
                  Câu hỏi {currentIndex + 1} / {QUIZ_QUESTIONS.length}
                </div>
                <div className="text-sm font-semibold text-[#0F766E] tabular-nums">
                  Điểm hiện tại: {score} / {QUIZ_QUESTIONS.length}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-[#F3EDE2] rounded-full overflow-hidden mb-6" aria-hidden="true">
                <div
                  className="h-full bg-[#B91C1C] transition-all duration-300"
                  style={{ width: `${((currentIndex + (hasAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              {/* Question */}
              <div className="mb-6">
                <p className="text-xs font-medium text-[#6E645C] mb-1.5">
                  Chủ đề: {currentQuestion.relatedLandmark}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1F1A17] leading-snug">
                  {currentQuestion.question}
                </h3>
              </div>

              {/* Answer Options */}
              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectOption = idx === currentQuestion.correctIndex;
                  const optionLetter = String.fromCharCode(65 + idx);

                  let buttonStyle = 'bg-[#FBF8F3] border-[#E4DDD1] text-[#1F1A17] hover:border-[#B91C1C]/60';
                  if (hasAnswered) {
                    if (isCorrectOption) {
                      buttonStyle = 'bg-[#ECFDF5] border-[#0F766E] text-[#065F46]';
                    } else if (isSelected && !isCorrectOption) {
                      buttonStyle = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
                    } else {
                      buttonStyle = 'bg-[#FBF8F3] border-[#E4DDD1] text-[#6E645C] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-lg border font-medium text-sm sm:text-base transition-colors flex items-center justify-between gap-3 ${
                        hasAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${buttonStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-md bg-white border border-current/20 flex items-center justify-center text-xs font-bold shrink-0 tabular-nums">
                          {optionLetter}
                        </span>
                        <span>{option}</span>
                      </div>

                      {hasAnswered && isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          Đáp án đúng
                        </span>
                      )}
                      {hasAnswered && isSelected && !isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B91C1C] shrink-0">
                          <XCircle className="w-4 h-4" />
                          Chưa đúng
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Dual-Coded Explanation & Next Button */}
              {hasAnswered && (
                <div className="pt-4 border-t border-[#F0EAE0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-sm text-[#4A423C] leading-relaxed">
                    <span className={`font-bold mr-1.5 ${isCorrect ? 'text-[#0F766E]' : 'text-[#B91C1C]'}`}>
                      {isCorrect ? 'Chính xác!' : 'Chưa đúng rồi!'}
                    </span>
                    {currentQuestion.explanation}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1F1A17] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Câu tiếp theo' : 'Xem kết quả'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mx-auto">
                <Award className="w-8 h-8" />
              </div>

              <div>
                <p className="text-sm font-semibold text-[#0F766E] tabular-nums mb-1">
                  Kết quả của bạn: {score} / {QUIZ_QUESTIONS.length} câu đúng
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1F1A17] mb-2">{rank.title}</h3>
                <p className="text-sm sm:text-base text-[#4A423C] max-w-lg mx-auto leading-relaxed">{rank.message}</p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Chơi lại từ đầu</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
