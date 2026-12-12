module

public import EpsNetsAnalysis.NoAlternation
public import EpsNetsAnalysis.GrowthGeometry

@[expose] public section

namespace EpsNets3D.Alternation
noncomputable section
open scoped Classical
open Finset

variable {α β κ : Type} {R : β → α → Prop}

def Ordered [LinearOrder κ] (R : β → α → Prop) (f : α → κ) :=
  ∀ a b x y z w, f x ≤ f y → f y ≤ f z → f z ≤ f w →
    R a x → ¬R b x → R b y → ¬R a y → R a z → ¬R b z → R b w → ¬R a w → False

theorem Ordered.inc [LinearOrder κ] {f : α → κ} (h : Ordered R f)
    {P : Finset α} {S : Finset β} {t : ℕ} (ht : 0 < t) (free : IsKt2FreeOn R P t S) :
    (∑ a ∈ S, (P.filter (R a)).card) ≤ P.card + 6*t*S.card := by
  obtain ⟨o,mono⟩ := key_order f
  let _ : LinearOrder α := o
  have no : Forbidden R := fun a b x y z w l m n =>
    h a b x y z w (mono l.le) (mono m.le) (mono n.le)
  exact incidence no ht free

def Sparse (R : β → α → Prop) (C : ℕ) :=
  ∀ {P : Finset α} {S : Finset β} {t : ℕ}, 0 < t → IsKt2FreeOn R P t S →
    (∑ a ∈ S, (P.filter (R a)).card) ≤ C*P.card + C*t*S.card

theorem pieces [LinearOrder κ] {I : Type} (J : Finset I) (G : I → β → α → Prop) (f : I → α → κ)
    (incl : ∀ i ∈ J, ∀ a x, G i a x → R a x)
    (cover : ∀ a x, R a x → ∃ i ∈ J, G i a x)
    (good : ∀ i ∈ J, Ordered (G i) (f i)) : Sparse R (6*J.card) := by
  intro P S t ht free
  have e (i : I) (hi : i ∈ J) :
      (∑ a ∈ S, (P.filter (G i a)).card) ≤ P.card+6*t*S.card := by
    apply (good i hi).inc ht
    intro a ha b hb ne
    apply lt_of_le_of_lt _ (free a ha b hb ne)
    apply card_le_card
    intro x hx
    obtain ⟨hx,h1,h2⟩ := mem_filter.mp hx
    exact mem_filter.mpr ⟨hx,incl i hi a x h1,incl i hi b x h2⟩
  have sub (a : β) (_ha : a ∈ S) : (P.filter (R a)).card ≤ ∑ i ∈ J, (P.filter (G i a)).card := by
    apply le_trans _ card_biUnion_le
    apply card_le_card
    intro x hx
    obtain ⟨hx,h⟩ := mem_filter.mp hx
    obtain ⟨i,hi,hh⟩ := cover a x h
    exact mem_biUnion.mpr ⟨i,hi,mem_filter.mpr ⟨hx,hh⟩⟩
  have h := sum_le_sum sub
  rw [sum_comm] at h
  have u := sum_le_sum e
  rw [sum_const,smul_eq_mul] at u
  linarith only [h,u,Nat.zero_le (J.card*P.card)]

open SampleBound

private theorem dyadic_sum (P C r J : ℕ) :
    (∑ j ∈ range J, 2*C*P/(2^j*r))*r*2^J + 4*C*P ≤ 4*C*P*2^J := by
  induction J with
  | zero => simp
  | succ J ih =>
    rw [sum_range_succ,pow_succ]
    linarith only [ih,Nat.div_mul_le_self (2*C*P) (2^J*r)]

def budget (C : ℕ) := ⌈upper (1/(8*C:ℝ))⌉₊ + 1

theorem Sparse.net {C : ℕ} (sparse : Sparse R C) (hc : 1 ≤ C) (g : Growth R 25)
    {ε : ℝ} (he : 0 < ε) (P : Finset α) (hp : P.Nonempty) :
    ∃ N, StrongNetAtLeast R ε P N ∧ (N.card:ℝ) ≤ 4*C*budget C/ε := by
  have hc' : 1 ≤ (C:ℝ) := by exact_mod_cast hc
  have hbg : 1 ≤ (budget C:ℝ) := by unfold budget; push_cast; simp
  let r := ⌈ε*P.card⌉₊
  have hr : ε*P.card ≤ r := Nat.le_ceil _
  by_cases small : ε*P.card ≤ 4*C
  · refine ⟨P,?_,(le_div_iff₀ he).mpr ?_⟩
    · refine ⟨Subset.refl _,?_⟩
      intro A ha
      have p : 0 < (P.filter (R A)).card := by
        exact_mod_cast (mul_pos he (show (0:ℝ) < P.card by exact_mod_cast card_pos.mpr hp)).trans_le ha
      obtain ⟨x,hx⟩ := card_pos.mp p
      exact ⟨x,(mem_filter.mp hx).1,(mem_filter.mp hx).2⟩
    linarith only [small,mul_le_mul_of_nonneg_left hbg (show 0 ≤ (4:ℝ)*C by positivity)]
  have large : 4*C ≤ r := by exact_mod_cast (show 4*(C:ℝ) ≤ r by linarith)
  have hr' : 0 < r := by omega
  obtain ⟨J,hJ⟩ := pow_unbounded_of_one_lt P.card (by decide : 1 < (2:ℕ))
  let k := fun j : ℕ => 2^j*r
  let t := fun j => k j/(2*C)
  let x := fun j => 2*C*P.card/k j
  have bounds (j : ℕ) : 0 < t j ∧ t j ≤ k j ∧ t j*(2*C) ≤ k j ∧ k j ≤ 4*C*t j := by
    have big : 4*C ≤ k j := large.trans (Nat.le_mul_of_pos_left _ (by positivity))
    have e := Nat.div_add_mod (k j) (2*C)
    have f := Nat.mod_lt (k j) (show 0 < 2*C by omega)
    have l : 2*C*(t j) + k j%(2*C) = k j := e
    have p : 0 < t j := Nat.div_pos (by omega) (by omega)
    exact ⟨p,Nat.div_le_self _ _,Nat.div_mul_le_self _ _,by linarith⟩
  have top : P.card < 2^J*r := hJ.trans_le (Nat.le_mul_of_pos_right _ hr')
  have zaran (j : ℕ) (_ : j < J) (S : Finset β) (hs : S.card = x j+1)
      (hf : IsKt2FreeOn R P (t j) S) :
      (∑ A ∈ S, ((P.filter (R A)).card : ℝ)) ≤
        C*(P.card:ℝ)+(t j:ℝ)*((x j+1:ℕ):ℝ)*C := by
    have e := sparse (bounds j).1 hf
    rw [hs] at e
    exact_mod_cast (show _ ≤ C*P.card+t j*(x j+1)*C from e.trans_eq (by ring))
  have cut (j : ℕ) (_ : j < J) :
      C*(P.card:ℝ)+(t j:ℝ)*((x j+1:ℕ):ℝ)*C < ((x j+1:ℕ):ℝ)*((k j):ℝ) := by
    have f : 2*C*P.card < (x j+1)*k j :=
      (Nat.div_lt_iff_lt_mul (by unfold k; positivity)).mp (Nat.lt_succ_self _)
    have u : C*P.card+t j*(x j+1)*C < (x j+1)*k j := by
      linarith only [f,Nat.mul_le_mul_left (x j+1) (bounds j).2.2.1]
    exact_mod_cast u
  have localNet (j : ℕ) (_ : j < J) (Q : Finset α) (_ : Q ⊆ P)
      (l : k j ≤ Q.card) (u : Q.card < 2*k j) :
      ∃ N : Finset α, N ⊆ Q ∧ N.card ≤ budget C ∧
        ∀ A, t j ≤ (Q.filter (R A)).card → ∃ z ∈ N, R A z := by
    have lo : 0 < k j := by unfold k; positivity
    obtain ⟨N,hN,sz⟩ := g.net (ε := 1/(8*C:ℝ)) (by positivity)
      (by rw [div_le_iff₀ (by positivity)]; linarith) Q (card_pos.mp (lo.trans_le l))
    refine ⟨N,hN.1,?_,?_⟩
    · exact Nat.le_succ_of_le (Nat.cast_le (α := ℝ) |>.mp (sz.trans (Nat.le_ceil _)))
    intro A hA
    apply hN.2
    rw [div_mul_eq_mul_div,one_mul,div_le_iff₀ (by positivity)]
    exact_mod_cast (show Q.card ≤ (Q.filter (R A)).card*(8*C) by
      linarith only [u,(bounds j).2.2.2,Nat.mul_le_mul_right (8*C) hA])
  obtain ⟨N,hN,sz⟩ := lopsided_zarankiewicz_strong_net_all_scales R P hp ε he J top t x
    (fun _ => budget C) C (fun _ => C) (fun j _ => (bounds j).2.1) zaran cut localNet
  rw [← sum_mul] at sz
  have hsum : (∑ j ∈ range J, x j)*r ≤ 4*C*P.card := by
    apply Nat.le_of_mul_le_mul_right _ (show 0 < (2:ℕ)^J by positivity)
    exact (Nat.le_add_right _ _).trans (dyadic_sum P.card C r J)
  have fin : N.card*r ≤ (4*C*P.card)*budget C := by
    apply (Nat.mul_le_mul_right r sz).trans
    rw [Nat.mul_right_comm]
    exact Nat.mul_le_mul_right _ hsum
  refine ⟨N,hN,(le_div_iff₀ he).mpr ?_⟩
  have ep : 0 < (P.card:ℝ) := by exact_mod_cast card_pos.mpr hp
  apply le_of_mul_le_mul_right _ ep
  have u : (N.card:ℝ)*r ≤ (4*C*P.card:ℝ)*budget C := by exact_mod_cast fin
  linarith only [u,mul_le_mul_of_nonneg_left hr (Nat.cast_nonneg (α := ℝ) N.card)]

end
end EpsNets3D.Alternation
