module

public import EpsNetsAnalysis.Transversals.Oct16.Data
public import EpsNetsAnalysis.Transversals.Oct16.Charge

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

open Dyadic16

variable (p : 1 ≤ k) (S : Finset (Row b k))

def mass (u : Start k) (e : Word b) := (Dyadic16.count (takes p) (generated p S u e):ℝ)

def visit (i : Row b k) (u : Start k) (e : Word b) : ℝ :=
  if takes p i (generated p S u e) then 1 else 0

theorem mass_visit (u : Start k) (e : Word b) :
    mass p S u e = ∑ i,visit p S i u e := by
  rw [mass,Dyadic16.count]
  simp [visit]

theorem paid_row (i : Row b k) (q : i ∉ S) :
    (Fintype.card (Word b):ℝ) ≤ 8*∑ u : Start k,∑ e : Word b,visit p S i u e := by
  obtain ⟨v,g⟩ := (available p (seen S i.1 i.2.1) i.2.2).mpr q
  have h : (∑ e : Word b,visit p S i v e) ≤ ∑ u : Start k,∑ e : Word b,visit p S i u e :=
    single_le_sum (f:=fun u => ∑ e : Word b,visit p S i u e)
      (fun _ _ => sum_nonneg fun _ _ => by unfold visit;split <;> norm_num) (mem_univ _)
  apply le_trans _ (mul_le_mul_of_nonneg_left h (by norm_num : (0:ℝ)≤8))
  rw [←uniform i.1 i.2.1]
  simp only [visit,collected,g,and_true,le_refl]

theorem start_cost :
    ((Fintype.card (Row b k):ℝ)-S.card)*Fintype.card (Word b) ≤
       8*∑ u : Start k,∑ e : Word b,mass p S u e := by
  have a (i : Row b k) :
      (1-pick S i)*Fintype.card (Word b) ≤ 8*∑ u,∑ e,visit p S i u e := by
    by_cases q : i ∈ S
    · simp only [pick,ite_eq_left q,sub_self,zero_mul]
      exact mul_nonneg (by norm_num) (sum_nonneg (fun _ _ => sum_nonneg
        (fun _ _ => by unfold visit; split <;> norm_num)))
    simpa [pick,q] using paid_row p S i q
  have h := sum_le_sum (s:=univ) fun i _ => a i
  rw [←sum_mul,sum_sub_distrib,pick_sum,sum_const,card_univ,nsmul_eq_mul,mul_one,
    ←mul_sum,sum_comm] at h
  simp_rw [mass_visit,show ∀ u, (∑ e : Word b,∑ i,visit p S i u e)=∑ i,∑ e,visit p S i u e from
    fun _ => sum_comm]
  exact h

def bad (f e : Word b) := (b:ℝ)/2-1/8 ≤ alignment f e

def broad : Site b p → Site b p → Prop
  | .inl _,.inl _ => True
  | .inl i,.inr a => takes p i a.val
  | .inr _,.inl _ => True
  | .inr c,.inr a => bad (word c.val) (word a.val)

def narrow : Site b p → Site b p → Prop
  | .inl _,.inl _ => True
  | .inl i,.inr a => takes p i a.val
  | .inr _,_ => False

def rate (T : Finset (Query b p)) (e : Word b) := ∑ c ∈ T,charge (word c.val) e

theorem spent (T : Finset (Query b p)) :
    ∑ e,rate p T e = T.card*(Fintype.card (Word b)*(2/base^b)) := by
  unfold rate
  rw [sum_comm]
  simp only [charge_sum,sum_const,nsmul_eq_mul]

theorem toll (T : Finset (Query b p)) (h : ∀ a : Query b p,
    (∀ i ∈ S,¬takes p i a.val) → ∃ c ∈ T,bad (word c.val) (word a.val))
    (u : Start k) (e : Word b) :
    (8*2^k:ℝ)*mass p S u e ≤ Fintype.card (Row b k) + (8*2^k:ℝ)*b*k*rate p T e := by
  have s : 0 ≤ rate p T e := sum_nonneg fun _ _ => charge_nn _ _
  let a := generated p S u e
  by_cases l : Fintype.card (Row b k) ≤ (8*2^k) * Dyadic16.count (takes p) a
  · obtain ⟨c,i,g⟩ := h ⟨a,l⟩ (skipped p S u e)
    have v : 1 ≤ rate p T e :=
      (charge_one (f:=word c.val) (e:=e) g).trans (single_le_sum
        (f:=fun j : Query b p => charge (word j.val) e) (fun _ _ => charge_nn ..) i)
    have m : mass p S u e ≤ b*(k:ℝ) := by
      unfold mass
      exact_mod_cast count_le p a
    apply le_add_of_nonneg_of_le (Nat.cast_nonneg _)
    rw [mul_assoc ((8:ℝ)*2^k) (b:ℝ)]
    exact (mul_le_mul_of_nonneg_left m (by positivity)).trans
      (le_mul_of_one_le_right (by positivity) v)
  have m : (8*2^k:ℝ)*mass p S u e ≤ Fintype.card (Row b k) := by
    unfold mass
    exact_mod_cast (le_of_not_ge l)
  exact le_add_of_le_of_nonneg m (by positivity)

end
end EpsNets3D.Transversals.Oct16
