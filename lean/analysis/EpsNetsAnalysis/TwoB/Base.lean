module

public import EpsNetsAnalysis.TwoB.Join
public import EpsNetsAnalysis.TwoB.Block

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


/-- 只需增大要求的倍数间距即可同时满足最后两项。 -/
structure Accuracy (l κ ε G : ℝ) : Prop where
  lp : 0 < l
  lu : l ≤ 1
  kp : 0 < κ
  ku : κ ≤ l / 1000
  ep : 0 < ε
  eu : ε ≤ l / 1000
  big : 1000 ≤ G
  far : 100 ≤ κ*l*G

theorem Accuracy.gp {l κ ε G : ℝ} (H : Accuracy l κ ε G) : 0 < G :=
  lt_of_lt_of_le (by norm_num) H.big

theorem Accuracy.k1 {l κ ε G : ℝ} (H : Accuracy l κ ε G) : κ ≤ 1/1000 :=
  by linarith [H.ku,H.lu]

theorem Accuracy.e1 {l κ ε G : ℝ} (H : Accuracy l κ ε G) : ε ≤ 1/1000 :=
  by linarith [H.eu,H.lu]

theorem suppressed {u κ : ℝ} (hp : 0 < κ) (hu : κ ≤ 1) (hn : 50 ≤ κ*u) :
    u - κ*u^2 < -10 := by
  have a : 0 < u := pos_of_mul_pos_right (by linarith : 0 < κ*u) hp.le
  have b : 50 ≤ u := hn.trans (by nlinarith)
  nlinarith [mul_le_mul_of_nonneg_right hn a.le]

variable {J : Type} [Fintype J] {L : J → ℝ} {l κ ε G : ℝ}

def root (J : Type) [Fintype J] (r : ℕ) : Layout J where
  Port := Bool
  Item := Bool × J
  Row := Bool × Fin r
  owner := Equiv.refl _
  hit x i := x.1 = i.1

theorem root_counts {r M : ℕ} (hM : 0 < M) (hc : r = 0 ∨ Fintype.card J = 1) :
    Counts (root J r) r M := by
  constructor
  · change 2 ≤ Fintype.card Bool
    decide
  · change ∀ v : Bool × J, (∑ x : Bool × Fin r, bit (x.1 = v.1)) = r
    intro v
    simpa using product_vote v.1 (fun _ : Fin r => True)
  · change ∀ x : Bool × Fin r, (∑ i : Bool × J, bit (x.1 = i.1)) ≤ M
    intro x
    rcases hc with e|e
    · exact (Nat.not_lt_zero _ (x.2.isLt.trans_eq e)).elim
    · have k := product_vote x.1 (fun _ : J => True)
      simp [e] at k
      simp_rw [eq_comm (a := x.1)]
      exact k.trans_le hM
  · change ∀ v w : Bool × J, v ≠ w →
      (∑ x : Bool × Fin r, bit (x.1 = v.1 ∧ x.1 = w.1)) + bit (v.1 = w.1) ≤ 1
    intro v w h
    rcases hc with e|e
    · subst r
      simpa using bit_le (v.1 = w.1)
    · have hs := Fintype.card_eq_one_iff.mp e
      obtain ⟨j,hj⟩ := hs
      have hn : v.1 ≠ w.1 := fun e => h (Prod.ext e ((hj _).trans (hj _).symm))
      have h0 : ∀ x : Bool × Fin r, bit (x.1 = v.1 ∧ x.1 = w.1) = 0 := by
        intro x
        exact bit_congr (iff_false_intro (fun hh => hn (hh.1.symm.trans hh.2))) |>.trans bit_false
      simp [h0,hn]
  · change M * Fintype.card (Bool × Fin r) + M * (2 * r) ≤
      r * Fintype.card (Bool × J) + M * (2 * r) * Fintype.card Bool
    simp only [Fintype.card_prod,Fintype.card_fin,Fintype.card_bool]
    linarith [Nat.zero_le (r*(2*Fintype.card J))]

def rootT (w : ℝ) (i : Bool) := if i then w else w^3
def rootX (w : ℝ) (i : Bool) := if i then (1 : ℝ) else w^2

theorem build_root {r : ℕ} (hL : Spaced L l) (H : Accuracy l κ ε G)
    (hc : r = 0 ∨ Fintype.card J = 1) :
    Nonempty (Chart (root J r) L κ ε G) := by
  let w := 1/G
  have hp := H.gp
  have w0 : 0 < w := by unfold w; positivity
  have we : G*w = 1 := by unfold w; field_simp
  have w1 : w < 1 := by nlinarith [H.big]
  have w2 : w^2 < 1 := pow_lt_one₀ w0.le w1 (by decide)
  have w3 : w^3 < w := by nlinarith [mul_lt_mul_of_pos_right w2 w0]
  have tp (g : Bool) : 0 < rootT w g ∧ rootT w g ≤ 1 := by
    cases g <;> simp [rootT] <;> constructor <;> first | positivity | linarith
  have xp (g : Bool) : 0 < rootX w g ∧ rootX w g ≤ 1 := by
    cases g <;> simp [rootX,abs_of_pos w0]; constructor <;> first | positivity | linarith
  have eq (g : Bool) : rootT w g / rootX w g = w := by
    cases g <;> simp [rootX,rootT]
    field_simp
  have hlt : G*w^3 = w^2 := by linear_combination w^2 * we
  have hl : G*w^2 = w := by linear_combination w * we
  have singleton (j : Fin r) (i : J) : L i = 1 := by
    rcases hc with e|e
    · exact (Nat.not_lt_zero _ (j.isLt.trans_eq e)).elim
    obtain ⟨u,hu⟩ := Fintype.card_eq_one_iff.mp e
    obtain ⟨k,hk⟩ := hL.top
    rw [(hu i).trans (hu k).symm,hk]
  let f (i : Bool × J) : Curve := ⟨L i.2 * rootT w i.1, L i.2, 0⟩
  refine ⟨{
    t := rootT w, x := fun i : Bool × Fin r => rootX w i.1, v := f, level := fun _ => 0,
    ht := tp, hx := fun j => xp j.1, pp := ?_, rp := ?_, close := ?_,
    common := ?_, member := ?_, strict := ?_ }⟩
  · intro i j h
    change Bool at i j
    have q : G * w^3 ≤ w := by rw [hlt]; nlinarith
    cases i <;> cases j <;> first | contradiction | exact Or.inl q | exact Or.inr q
  · rintro ⟨g,i⟩ j
    change Bool at j
    cases g <;> cases j
    · exact Or.inr hlt.le
    · exact Or.inl hl.le
    · exact Or.inr (hlt.le.trans w2.le)
    · exact Or.inr we.le
  · rintro ⟨g,j⟩
    change Close (f (g,j)) (rootT w g) (L j) ε
    have h := (tp g).1
    constructor <;> simp [f, h.ne', H.ep.le]
  · rintro ⟨g,j⟩
    change (f (g,j)).raw (rootT w g) = 0
    simp [f,Curve.raw,(tp g).1.ne']
  · rintro ⟨g,i⟩ ⟨h,j⟩ he
    change g = h at he
    subst h
    change -2 ≤ (f (g,j)).score κ (rootX w g)
    simp only [Curve.score,Curve.raw,f,singleton i,one_mul,zero_mul,sub_zero,eq]
    nlinarith [H.kp,H.k1,mul_le_mul_of_nonneg_right H.k1 (sq_nonneg w)]
  · rintro ⟨g,i⟩ ⟨h,j⟩ ⟨k,v⟩ he hn
    change g = h at he
    change g ≠ k at hn
    subst h
    change (f (k,v)).score κ (rootX w g) < (f (g,j)).score κ (rootX w g)
    simp only [Curve.score,Curve.raw,f,singleton i,one_mul,zero_mul,sub_zero,eq]
    cases g <;> cases k <;> try contradiction
    · have hr : rootT w true / rootX w false = G := by
        simp only [rootT, rootX, Bool.false_eq_true, ite_false, ite_true]
        field_simp
        linarith
      rw [hr]
      have hkg : 50 ≤ κ*G := by nlinarith [H.far,mul_le_mul_of_nonneg_right H.lu (mul_pos H.kp hp).le]
      have s := suppressed H.kp (by linarith [H.k1]) hkg
      nlinarith [H.kp,H.k1,mul_le_mul_of_nonneg_right H.k1 (sq_nonneg w)]
    · simp only [rootT,rootX,Bool.false_eq_true,ite_false,ite_true,div_one]
      have pos : 0 < 1 - κ*(w+w^3) := by nlinarith [H.k1,H.kp]
      nlinarith [mul_pos (sub_pos.mpr w3) pos]

end
end EpsNets3D.TwoB
