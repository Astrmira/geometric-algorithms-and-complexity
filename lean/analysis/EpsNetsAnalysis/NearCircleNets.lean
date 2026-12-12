module

public import EpsNetsAnalysis.NearCircleCubic
public import EpsNetsAnalysis.GeometricNets

@[expose] public section

namespace EpsNets3D.NearCircle
noncomputable section
open scoped Classical
open Finset

open Filter Topology

variable {K q : ℕ}

def transversal (S : Finset (Idx K q)) : Prop :=
  ∀ a b : Idx K q, a.1 ≠ b.1 → ∃ x ∈ S, edge a b x

def row (S : Finset (Idx K q)) (i : Fin K) := S.filter (fun x => x.1 = i)

theorem avoid_single {S : Finset (Idx K q)} {i : Fin K} (hq : 0 < q)
    (h : (row S i).card ≤ 1) : ∃ p : Fin q, ∀ x ∈ S, x.1 = i → x.2 = p := by
  rcases (row S i).eq_empty_or_nonempty with e|⟨y,hy⟩
  · refine ⟨⟨0,hq⟩,?_⟩
    intro x hx he
    have : x ∈ row S i := mem_filter.mpr ⟨hx,he⟩
    simp [e] at this
  · exact ⟨y.2,fun x hx he => congrArg Prod.snd
      (card_le_one.mp h x (mem_filter.mpr ⟨hx,he⟩) y hy)⟩

theorem minimum {S : Finset (Idx K q)} (hq : 0 < q) (h : transversal S) :
    2*(K-1) ≤ S.card := by
  let G := fun i => 2 ≤ (row S i).card
  have bad : (univ.filter fun i => ¬G i).card ≤ 1 := by
    apply card_le_one.mpr
    intro i hi j hj
    by_contra ne
    have hi' : ¬ 2 ≤ (row S i).card := (mem_filter.mp hi).2
    have hj' : ¬ 2 ≤ (row S j).card := (mem_filter.mp hj).2
    obtain ⟨p,hp⟩ := avoid_single (S := S) (i := i) hq (by omega)
    obtain ⟨r,hr⟩ := avoid_single (S := S) (i := j) hq (by omega)
    obtain ⟨x,hx,hx'⟩ := h (i,p) (j,r) ne
    rcases hx' with ⟨e,f⟩|⟨e,f⟩
    · exact f (hp x hx e)
    · exact f (hr x hx e)
  have cnt := card_filter_add_card_filter_not (s := univ) G
  rw [card_univ,Fintype.card_fin] at cnt
  have lo : K-1 ≤ (univ.filter G).card := by omega
  have e : ∑ i : Fin K, (row S i).card = S.card := by
    simp only [row,sum_card_fiberwise_eq_card_filter,mem_univ,filter_true]
  calc
    _ ≤ 2*(univ.filter G).card := Nat.mul_le_mul_left _ lo
    _ = ∑ _i ∈ univ.filter G, 2 := by simp [Nat.mul_comm]
    _ ≤ ∑ i ∈ univ.filter G, (row S i).card :=
      sum_le_sum fun _ hi => (mem_filter.mp hi).2
    _ ≤ ∑ i : Fin K, (row S i).card := sum_le_sum_of_subset (filter_subset _ _)
    _ = _ := e

theorem optimum (hK : 0 < K) (hq : 2 ≤ q) :
    ∃ S : Finset (Idx K q), transversal S ∧ S.card = 2*(K-1) := by
  let z : Fin K := ⟨0,hK⟩
  let L : Finset (Fin q) := {⟨0,by omega⟩,⟨1,by omega⟩}
  have hL : L.card = 2 := by simp [L,Fin.ext_iff]
  have choose (p : Fin q) : ∃ r ∈ L, r ≠ p := by
    by_contra! h
    have h1 : L.card ≤ 1 := card_le_one.mpr (fun u hu v hv => (h u hu).trans (h v hv).symm)
    omega
  refine ⟨univ.erase z ×ˢ L, ?_, by simp [card_product,hL,Nat.mul_comm]⟩
  rintro ⟨i,p⟩ ⟨j,r⟩ h
  by_cases e : i = z
  · have ej : j ≠ z := by intro ej; exact h (e.trans ej.symm)
    obtain ⟨s,hs,hne⟩ := choose r
    exact ⟨(j,s),mem_product.mpr ⟨mem_erase.mpr ⟨ej,mem_univ _⟩,hs⟩,Or.inr ⟨rfl,hne⟩⟩
  · obtain ⟨s,hs,hne⟩ := choose p
    exact ⟨(i,s),mem_product.mpr ⟨mem_erase.mpr ⟨e,mem_univ _⟩,hs⟩,Or.inl ⟨rfl,hne⟩⟩

def arm (a : Idx K q) := (univ.erase a.2).image (fun p => (a.1,p))

@[simp] theorem arm_mem {a x : Idx K q} : x ∈ arm a ↔ x.1 = a.1 ∧ x.2 ≠ a.2 := by
  obtain ⟨i,p⟩ := x
  simp [arm,eq_comm,and_comm]

theorem edge_card (a b : Idx K q) (hab : a.1 ≠ b.1) :
    (univ.filter (edge a b)).card = 2*(q-1) := by
  have he : univ.filter (edge a b) = arm a ∪ arm b := by ext; simp [edge]
  have hd : Disjoint (arm a) (arm b) := by
    rw [disjoint_left]
    exact fun _ x y => hab ((arm_mem.mp x).1.symm.trans (arm_mem.mp y).1)
  have hc (x : Idx K q) : (arm x).card = q-1 := by
    unfold arm
    rw [card_image_of_injective _ (fun _ _ h => (Prod.mk.inj h).2)]
    simp
  rw [he,card_union_of_disjoint hd,hc,hc,two_mul]

/-- 阈值按原始的 qK 个互异点计算，且所有查询同时包含原点。 -/
theorem fixed_lower {η ε : ℝ} (hη : 0 < η) (_hK : 2 ≤ K) (hq : 2 ≤ q)
    (hsize : ε * ((K:ℝ)*q) < 2*((q:ℝ)-1)) :
    ∃ P : Finset (ℝ × ℝ), P.card = K*q ∧
      ∀ N, StrongNet (contains η) ε P N → 2*(K-1) ≤ N.card := by
  obtain ⟨p,inj,rep⟩ := realisation hη K q
  let P := univ.image p
  have hc : P.card = K*q := by
    simp [P,card_image_of_injective _ inj,Idx]
  refine ⟨P,hc,?_⟩
  intro N hN
  let S := univ.filter fun x => p x ∈ N
  have h : transversal S := by
    intro a b ne
    obtain ⟨E,hE⟩ := rep a b ne
    have e : P.filter (contains η E) = (univ.filter (edge a b)).image p := by
      ext y
      simp only [P,mem_filter,mem_image]
      constructor
      · rintro ⟨⟨x,hx,rfl⟩,hh⟩
        exact ⟨x,⟨hx,(hE x).mp hh⟩,rfl⟩
      · rintro ⟨x,⟨hx,hh⟩,rfl⟩
        exact ⟨⟨x,hx,rfl⟩,(hE x).mpr hh⟩
    have heavy : ε * P.card < ((P.filter (contains η E)).card : ℝ) := by
      rw [e,hc,card_image_of_injective _ inj,edge_card a b ne]
      push_cast [Nat.cast_sub (show 1 ≤ q by omega)]
      exact hsize
    obtain ⟨y,hy,hh⟩ := hN.2 E heavy
    obtain ⟨x,hx,rfl⟩ := mem_image.mp (hN.1 hy)
    exact ⟨x,mem_filter.mpr ⟨hx,hy⟩,(hE x).mp hh⟩
  have sub : S.image p ⊆ N := by
    intro y hy
    obtain ⟨x,hx,rfl⟩ := mem_image.mp hy
    exact (mem_filter.mp hx).2
  have le := card_le_card sub
  rw [card_image_of_injective _ inj] at le
  exact (minimum (by omega) h).trans le

theorem all_epsilon_lower {η ε : ℝ} (hη : 0 < η) (he : 0 < ε) (hu : ε < 1) :
    ∃ P : Finset (ℝ × ℝ), P.Nonempty ∧ ∀ N, StrongNet (contains η) ε P N →
      2*⌈2/ε⌉₊ - 4 ≤ N.card ∧ 4-4*ε ≤ ε*N.card := by
  let K := ⌈2/ε⌉₊ - 1
  have h2 : 2 < ⌈2/ε⌉₊ := Nat.lt_ceil.mpr (by rw [lt_div_iff₀ he]; push_cast; linarith)
  have hK : 2 ≤ K := by unfold K; omega
  have hK' : (K:ℝ) < 2/ε := Nat.lt_ceil.mp (by unfold K; omega)
  have hK'' : 2/ε ≤ (K:ℝ)+1 := by
    have h := Nat.le_ceil (2/ε)
    rwa [show ⌈2/ε⌉₊ = K+1 by unfold K; omega,Nat.cast_add,Nat.cast_one] at h
  rw [lt_div_iff₀ he] at hK'
  rw [div_le_iff₀ he] at hK''
  have hpos : 0 < 2-ε*K := by linarith
  obtain ⟨q,hq⟩ := exists_nat_gt (2/(2-ε*K) + 2)
  have hq' : 2 ≤ q := by
    have : (2:ℝ) ≤ q := by linarith [show 0 < 2/(2-ε*K) by positivity]
    exact_mod_cast this
  have ht : 2/(2-ε*K) < q := by linarith
  rw [div_lt_iff₀ hpos] at ht
  obtain ⟨P,hc,hN⟩ := fixed_lower (ε := ε) hη hK hq' (by linarith)
  refine ⟨P,card_pos.mp (by rw [hc]; positivity),?_⟩
  intro N hn
  have le := hN N hn
  have h : 2*((K:ℝ)-1) ≤ N.card := by
    have g := Nat.cast_le (α := ℝ) |>.mpr le
    push_cast [Nat.cast_sub (show 1 ≤ K by omega)] at g
    exact g
  refine ⟨by unfold K at le; omega,?_⟩
  linarith [mul_le_mul_of_nonneg_left h he.le]

/-- 每一条双簇边上的分数权重至少为一。 -/
def fractional (w : Idx K q → ℝ) :=
  (∀ x, 0 ≤ w x) ∧ ∀ a b : Idx K q, a.1 ≠ b.1 →
    1 ≤ ∑ x ∈ univ.filter (edge a b), w x

private theorem sum_arm (w : Idx K q → ℝ) (i : Fin K) (p : Fin q) :
    ∑ x ∈ arm (i,p), w x = (∑ r : Fin q, w (i,r)) - w (i,p) := by
  unfold arm
  rw [sum_image (fun _ _ _ _ h => (Prod.mk.inj h).2)]
  exact eq_sub_of_add_eq (sum_erase_add _ _ (mem_univ p))

theorem fractional_optimum (hK : 2 ≤ K) (hq : 2 ≤ q) :
    (∃ w : Idx K q → ℝ, fractional w ∧
       ∑ x, w x = (K:ℝ)*q/(2*(q-1:ℝ))) ∧
    ∀ w : Idx K q → ℝ, fractional w → (K:ℝ)*q/(2*(q-1:ℝ)) ≤ ∑ x, w x := by
  have hq' : (1:ℝ) < q := by exact_mod_cast hq
  have hp : 0 < 2*((q:ℝ)-1) := by linarith
  constructor
  · refine ⟨fun _ => 1/(2*((q:ℝ)-1)),⟨fun _ => by positivity,?_⟩,?_⟩
    · intro a b h
      rw [sum_const,nsmul_eq_mul,edge_card a b h]
      push_cast [Nat.cast_sub (show 1 ≤ q by omega)]
      exact le_of_eq (by field_simp)
    · simp [Idx,div_eq_mul_inv]
  intro w hw
  let W := fun i : Fin K => ∑ p : Fin q, w (i,p)
  have pair (i j : Fin K) (hne : i ≠ j) : (q:ℝ) ≤ (q-1:ℝ)*(W i+W j) := by
    have h (p : Fin q) : 1 ≤ (W i - w (i,p)) + (W j - w (j,p)) := by
      have h' := hw.2 (i,p) (j,p) hne
      have he : univ.filter (edge (i,p) (j,p)) = arm (i,p) ∪ arm (j,p) := by ext; simp [edge]
      have hd : Disjoint (arm (i,p)) (arm (j,p)) := by
        rw [disjoint_left]
        exact fun _ x y => hne ((arm_mem.mp x).1.symm.trans (arm_mem.mp y).1)
      rwa [he,sum_union hd,sum_arm,sum_arm] at h'
    have e := sum_le_sum (s := univ) (fun p _ => h p)
    rw [sum_add_distrib,sum_sub_distrib,sum_sub_distrib] at e
    simp only [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul,mul_one] at e
    unfold W at *
    linarith
  let _ : NeZero K := ⟨by omega⟩
  let a : Fin K := ⟨1,by omega⟩
  have ha : a ≠ 0 := by intro h; have := congrArg Fin.val h; simp [a] at this
  let e := Equiv.addRight a
  have ne (i : Fin K) : i ≠ e i := by
    intro h
    apply ha
    exact add_left_cancel (show i + a = i + 0 from h.symm.trans (add_zero i).symm)
  have s := sum_le_sum (s := univ) (fun i _ => pair i (e i) (ne i))
  rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul,← mul_sum,sum_add_distrib,
      Equiv.sum_comp e W] at s
  rw [div_le_iff₀ hp,Fintype.sum_prod_type]
  change (K:ℝ)*q ≤ (∑ i, W i)*(2*((q:ℝ)-1))
  linarith only [s]

end
end EpsNets3D.NearCircle
