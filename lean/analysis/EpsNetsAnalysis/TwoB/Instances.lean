module

public import EpsNetsAnalysis.TwoB.Sampling
public import EpsNetsAnalysis.TwoB.Embedding

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [Fintype X] [Fintype V]


variable {J : Type} {D : Layout J} {r : ℕ}

def edge (D : Layout J) (i : D.Item) := univ.filter fun x => D.hit x i

@[simp] theorem in_edge (i : D.Item) (x : D.Row) : x ∈ edge D i ↔ D.hit x i := by
  simp [edge]

theorem Counts.dense [Fintype J] (h : Counts D r (2^r)) (w : Fintype.card J = 2*2^r) :
    Dense (edge D) r := by
  constructor
  · intro i
    simpa only [edge,sum_bit] using h.uniform i
  · intro i j ne
    have e : edge D i ∩ edge D j = univ.filter (fun x => D.hit x i ∧ D.hit x j) := by
      ext x; simp
    rw [e,← sum_bit]
    exact (Nat.le_add_right _ _).trans (h.linear _ _ ne)
  · intro x
    simpa only [atRow,in_edge,sum_bit] using h.cap x
  · have own : Fintype.card D.Item = Fintype.card D.Port * (2*2^r) := by
      rw [Fintype.card_congr D.owner,Fintype.card_prod,w]
    have a := h.size
    refine (Nat.le_add_right _ _).trans (a.trans ?_)
    rw [own]
    exact le_of_eq (by ring)

theorem Counts.rows [Fintype J] {M : ℕ} (h : Counts D r M) (w : 0 < Fintype.card J) :
    r ≤ Fintype.card D.Row := by
  have p : 0 < Fintype.card D.Item := by
    rw [Fintype.card_congr D.owner,Fintype.card_prod]
    exact Nat.mul_pos (by have := h.two; omega) w
  obtain ⟨i⟩ := Fintype.card_pos_iff.mp p
  rw [← h.uniform i, sum_bit]
  exact card_le_univ _

/-- n 是抽样前的行数。保留的行只要不超过 n 即可。 -/
structure Obstruction (r n : ℕ) where
  X : Type
  V : Type
  [fx : Fintype X]
  [fv : Fintype V]
  R : Finset X
  Q : X → ℝ × ℝ
  C : V → CubicPoly
  pos : ∀ x, 0 < (Q x).1
  left : ∀ i, (C i).c0 < 0
  right : ∀ i, (C i).c3 < 0
  inj : Function.Injective Q
  ne : R.Nonempty
  size : R.card ≤ n
  hard : ∀ S ⊆ R, 100000*S.card ≤ n → ∃ (i : V) (B : Finset X),
    B ⊆ R ∧ r ≤ 4*B.card ∧
    (∀ x ∈ B, (Q x).2 < (C i).eval (Q x).1) ∧
    (∀ x ∈ S, (C i).eval (Q x).1 < (Q x).2)

attribute [instance] Obstruction.fx Obstruction.fv

def adjust (Q : ℝ × ℝ) : ℝ × ℝ := (Q.1,Q.2-Q.1^3)
def lower (C : CubicPoly) : CubicPoly := { C with c3 := C.c3-1 }

theorem lower_eval (C : CubicPoly) (x : ℝ) :
    (lower C).eval x = C.eval x - x^3 := by
  simp only [lower, CubicPoly.eval]
  ring

theorem adjust_injective : Function.Injective adjust := by
  rintro ⟨x,y⟩ ⟨a,b⟩ e
  simp [adjust] at e
  exact Prod.ext e.1 (show y = b by rw [e.1] at e; linarith [e.2])

theorem get_hard [Fintype J] (hr : 24000 ≤ r) (hw : Fintype.card J = 2*2^r)
    {L : J → ℝ} {l κ ε G : ℝ} (h : Spaced L l) (H : Accuracy l κ ε G)
    (cnt : Counts D r (2^r)) (T : Chart D L κ ε G) :
    Nonempty (Obstruction r (Fintype.card D.Row)) := by
  have hn := cnt.rows (by rw [hw]; positivity)
  obtain ⟨R,ne,hard⟩ := (cnt.dense hw).sample (by omega) (hr.trans hn)
  obtain ⟨Q,inj,hx,ok⟩ := T.polys
  refine ⟨⟨D.Row,D.Item,R,adjust ∘ Q,fun i => lower ((T.v i).poly κ),
    ?_,?_,?_,adjust_injective.comp inj,ne,card_le_univ _,?_⟩⟩
  · intro x
    change 0 < (Q x).1
    rw [hx]
    exact (T.hx _).1
  · intro i
    have ht := (T.ht (D.home i)).1
    have a := ((T.close i).bounds H ht (h.lo _) (h.hi _)).2.1
    have b : 0 < (T.v i).b := lt_of_lt_of_le (by have := H.lp; positivity) a
    exact mul_neg_of_neg_of_pos (neg_lt_zero.mpr H.kp) (pow_pos b 2)
  · intro i
    change -(T.v i).c - 1 < 0
    linarith [(T.close i).c0]
  · intro S hs sm
    obtain ⟨i,d,g⟩ := hard S hs sm
    refine ⟨i,edge D i ∩ R,inter_subset_right,g,?_,?_⟩
    · intro x hx'
      have p := (ok x i).1.mpr ((in_edge _ _).mp (mem_inter.mp hx').1)
      simpa only [Function.comp_apply,adjust,lower_eval,sub_lt_sub_iff_right] using p
    · intro x hx'
      have m : ¬ D.hit x i := fun hi =>
        disjoint_left.mp d ((in_edge _ _).mpr hi) hx'
      have p := lt_of_le_of_ne (not_lt.mp (mt (ok x i).1.mp m)) (ok x i).2.symm
      simpa only [Function.comp_apply,adjust,lower_eval,sub_lt_sub_iff_right] using p

/-- 先固定任意大的列长，再由双重归纳得到一个有限实例。 -/
theorem hard_size (r : ℕ) (hr : 24000 ≤ r) :
    ∃ n, r ≤ n ∧ 8*n ≤ r * ack (r+3) 3 ∧ Nonempty (Obstruction r n) := by
  let w := 2 * 2^r - 1
  have m : 0 < 2^r := by positivity
  have hw : Fintype.card (Fin (w+1)) = 2*2^r := by
    rw [Fintype.card_fin]
    unfold w
    omega
  obtain ⟨L,l,κ,ε,G,h,H⟩ := schedule_exists w
  obtain ⟨D,c,p,⟨T⟩⟩ := recursive_cubics r w m _ (Fintype.card_fin _) _ _ _ _ _ h H
  refine ⟨_,c.rows (by rw [hw]; omega),?_,get_hard hr hw h H c T⟩
  have a := (c.dense hw).total
  rw [Fintype.card_congr D.owner,Fintype.card_prod,hw] at a
  have b : Fintype.card D.Row ≤ 4*r*Fintype.card D.Port := by
    apply Nat.le_of_mul_le_mul_left _ m
    exact a.trans (le_of_eq (by ring))
  have p' : PortBound r (2*2^r) (Fintype.card D.Port) := by
    rw [← hw, Fintype.card_fin]
    exact p
  calc
    _ ≤ 8*(4*r*Fintype.card D.Port) := Nat.mul_le_mul_left _ b
    _ = r*(32*Fintype.card D.Port) := by ring
    _ ≤ _ := Nat.mul_le_mul_left _ (p'.quant (by omega))

theorem hard_exists (r : ℕ) (hr : 24000 ≤ r) :
    ∃ n, r ≤ n ∧ Nonempty (Obstruction r n) := by
  obtain ⟨n,u,_,w⟩ := hard_size r hr
  exact ⟨n,u,w⟩

end
end EpsNets3D.TwoB
