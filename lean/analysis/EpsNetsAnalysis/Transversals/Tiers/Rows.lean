module

public import EpsNetsAnalysis.Transversals.Tiers.Mass

@[expose] public section

namespace EpsNets3D.Transversals.Tier
noncomputable section
open scoped Classical
open Finset


open Nav Moment EpsNets3D.Transversals.Uniform
variable {I : Type} {r k m n q : ℕ} {a b c p t u v x y z : ℝ} {i j : I}

variable [Fintype I] {w : Site I r → ℝ} {Y : Site I r → Site I r → ℝ}
  {S : Finset I} {T : Target I r}

def row (Y : Site I r → Site I r → ℝ) (i j : I) := Y (.inl i) (.inl j)
def cross (Y : Site I r → Site I r → ℝ) (q : ℕ) := ∑ i : I,layer (Y (.inl i)) q
def rest (Y : Site I r → Site I r → ℝ) := ∑ i,off (row Y) i

theorem row_inc (f : SA (Table I r) w Y) (a : 1 ≤ q) (b : q ≤ r)
    (l : n+q=Fintype.card I) (i : I) :
    ((Fintype.card I:ℝ)-1)*(w (.inl i)-layer (Y (.inl i)) q) ≤ n*off (row Y) i := by
  have m : i ∈ (univ : Finset I) := mem_univ _
  have p : (0:ℕ) < Fintype.card I := by omega
  have d : n ≤ (univ.erase i).card := by rw [card_erase_of_mem m,card_univ];omega
  have d' : ((univ.erase i).card:ℝ) = Fintype.card I-1 := by
    rw [card_erase_of_mem m,card_univ,Nat.cast_sub p,Nat.cast_one]
  rw [←d',off]
  apply average _ d
  intro S _ g
  obtain ⟨T,h⟩ := load_set (Y (.inl i)) a b (g ▸ l)
  have j := f.inc (.inl i) (.inr T)
  rw [h] at j
  exact sub_le_iff_le_add.mpr j

theorem row_exc (f : SA (Table I r) w Y) (a : 1 ≤ q) (b : q ≤ r) (o : 1 ≤ n)
    (l : n+q=Fintype.card I) (i : I) :
    ((Fintype.card I:ℝ)-1)*(1-w (.inl i)-(layer w q-layer (Y (.inl i)) q)) ≤
      ((n:ℝ)-1)*(core w-w (.inl i)-off (row Y) i) := by
  have m : i ∈ (univ : Finset I) := mem_univ _
  have p : (0:ℕ) < Fintype.card I := by omega
  have d : n-1 ≤ (univ.erase i).card := by rw [card_erase_of_mem m,card_univ];omega
  let z (j : Site I r) := w j-Y (.inl i) j
  have k (S : Finset I) (v : S ⊆ univ.erase i) (g : S.card=n-1) :
      1-w (.inl i)-(layer w q-layer (Y (.inl i)) q) ≤ ∑ j ∈ S,z (.inl j) := by
    have m0 : i ∉ S := fun u => (mem_erase.mp (v u)).1 rfl
    obtain ⟨T,h⟩ := load_set z a b (S:=insert i S) (by rw [card_insert_of_notMem m0];omega)
    have e : z (.inl i) = 0 := by simp [z,f.diag]
    have t : layer z q = layer w q-layer (Y (.inl i)) q := by unfold layer z;rw [sum_sub_distrib]
    rw [sum_insert m0,e,zero_add,t] at h
    rw [sub_le_iff_le_add,←h]
    exact f.exc _ _
  have j := average _ d k
  rw [card_erase_of_mem m,card_univ,Nat.cast_sub p,Nat.cast_one,Nat.cast_sub o,Nat.cast_one] at j
  unfold z at j
  rw [sum_sub_distrib,sum_erase_eq_sub m] at j
  exact j

theorem link (f : SA (Table I r) w Y) (o : 0 < Fintype.card I) (q : ℕ) : layer w q ≤ cross Y q := by
  obtain ⟨i⟩ := Fintype.card_pos_iff.mp o
  unfold cross layer
  rw [sum_comm]
  apply sum_le_sum
  intro T _
  have h := f.inc (.inr T) (.inl i)
  rw [core_load,core] at h
  exact h.trans_eq (sum_congr rfl fun j _ => f.symm _ _)

end
end EpsNets3D.Transversals.Tier
