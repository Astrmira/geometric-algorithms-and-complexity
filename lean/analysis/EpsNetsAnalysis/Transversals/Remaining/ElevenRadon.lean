module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenSigns

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

variable {m n : ℕ} {W : ℕ → ℕ} {q : Board m W n}
  {A B i j k l x y z : ℕ}

-- 三项 Plücker 乘积不可能带同一个严格符号。各列排序由相邻换位核实。
theorem Board.gp (q : Board m W n) (i j k a b c d : ℕ) (s t u v y z : Bool)
    (e : (!(u == v)) = (s == t)) (f : (y == z) = (s == t))
    (h₀ : Signed s (q.D i j k a b)) (h₁ : Signed t (q.D i j k c d))
    (h₂ : Signed u (q.D i j k a c)) (h₃ : Signed v (q.D i j k b d))
    (h₄ : Signed y (q.D i j k a d)) (h₅ : Signed z (q.D i j k b c)) : False := by
  have l := h₀.prod h₁
  have m₀ := (h₂.prod h₃).flip
  have r := h₄.prod h₅
  rw [e] at m₀
  rw [f] at r
  apply ((l.plus m₀).plus r).bad
  unfold D
  linear_combination q.s^2 * (q.hull.plucker (q.f i) (q.f j) (q.f k)
    (q.f a) (q.f b) (q.f c) (q.f d))

theorem Board.cut_sign (q : Board m W n) {A : ℕ} (h : q.C A) :
    ∃ p, ∀ i < 11, Signed (A.testBit i) (val q.v p (q.f i)) := by
  obtain ⟨p,hp,hn⟩ := h
  refine ⟨p,fun i hi => ?_⟩
  unfold Signed
  split
  · rename_i l
    exact hp _ ((q.uniq.mem hi).mpr l)
  rename_i l
  exact hn _ (fun k => l ((q.uniq.mem hi).mp k))

theorem Board.empty (q : Board m W n) : q.C 0 := by
  refine ⟨const (-1),?_,?_⟩
  · simp [sel,pick]
  simp

theorem Board.single (q : Board m W n) (i : ℕ) (h : i < 11) : q.C (bit i) := by
  unfold C
  rw [sel_bit _ h]
  exact (q.hull.vertex _).cut

theorem Board.face_cut (q : Board m W n) (A : ℕ) (h : q.F A) : q.C A :=
  Face.cut h

theorem Signed.matching {x y : ℝ} {b p : Bool} (h : Signed b x)
    (u : Signed (p == b) y) : Signed p (x*y) := by
  have l : (b == (p == b)) = p := by cases b <;> cases p <;> decide
  have hu := h.prod u
  rwa [l] at hu

theorem Signed.opposite {x y : ℝ} {b p : Bool} (h : Signed b x)
    (u : Signed (!(p == b)) y) : Signed p (-(x*y)) := by
  have l : (!(b == (!(p == b)))) = p := by cases b <;> cases p <;> decide
  have hu := (h.prod u).flip
  rwa [l] at hu

-- 单点、棱、可切三元组都给出同一个矛盾。限制到六点后，六项均有严格同号。
theorem Board.radon (q : Board m W n) (a b c d e f A : ℕ) (p : Bool)
    (bd : in5 a b c d e = true) (bf : f < 11) (u : q.C A)
    (h0 : Signed (p == A.testBit a) (q.D b c d e f))
    (h1 : Signed (!(p == A.testBit b)) (q.D a c d e f))
    (h2 : Signed (p == A.testBit c) (q.D a b d e f))
    (h3 : Signed (!(p == A.testBit d)) (q.D a b c e f))
    (h4 : Signed (p == A.testBit e) (q.D a b c d f))
    (h5 : Signed (!(p == A.testBit f)) (q.D a b c d e)) : False := by
  simp only [in5,Bool.and_eq_true,decide_eq_true_eq] at bd
  obtain ⟨⟨⟨⟨b0,b1⟩,b2⟩,b3⟩,b4⟩ := bd
  obtain ⟨r,w⟩ := q.cut_sign u
  have s0 := (w a b0).matching (p:=p) h0
  have s1 := (w b b1).opposite (p:=p) h1
  have s2 := (w c b2).matching (p:=p) h2
  have s3 := (w d b3).opposite (p:=p) h3
  have s4 := (w e b4).matching (p:=p) h4
  have s5 := (w f bf).opposite (p:=p) h5
  apply (((((s0.plus s1).plus s2).plus s3).plus s4).plus s5).bad
  unfold D
  linear_combination q.s * (circuit q.v r (q.f a) (q.f b) (q.f c)
    (q.f d) (q.f e) (q.f f))

end
end EpsNets3D.Transversals.Eleven
