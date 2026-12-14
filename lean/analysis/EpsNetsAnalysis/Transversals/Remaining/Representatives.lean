module

public import EpsNetsAnalysis.Transversals.Remaining.Shapes

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset
open scoped Classical

variable {I : Type} {A H : Finset (Finset I)} {P : I → Site} {S : Finset ℝ}

def Separate (A : Finset (Finset I)) :=
  ∀ T ∈ A, ∀ B ∈ A, T ≠ B → 12*(T ∩ B).card ≤ T.card

def Clusters (H A : Finset (Finset I)) :=
  ∀ T ∈ H, ∃ B ∈ A, B.card ≤ 12*(T ∩ B).card

-- 总是先取当前最小的迹。后取的代表较大，因此小交条件对两个方向都成立。
theorem representatives (H : Finset (Finset I)) :
    ∃ A ⊆ H, Separate A ∧ Clusters H A := by
  induction H using Finset.strongInductionOn with
  | _ H ih =>
    rcases H.eq_empty_or_nonempty with rfl|ne
    · exact ⟨∅,Subset.rfl,by simp [Separate],by simp [Clusters]⟩
    obtain ⟨B,hB,l⟩ := exists_min_image H Finset.card ne
    let rest := H.filter (fun T => 12*(T ∩ B).card < B.card)
    have down : rest ⊂ H := by
      refine ⟨filter_subset ..,fun h => ?_⟩
      have bad := (mem_filter.mp (h hB)).2
      rw [inter_self] at bad
      omega
    obtain ⟨A,sub,s,t⟩ := ih rest down
    have f (C) (m : C ∈ A) : 12*(C ∩ B).card < B.card := (mem_filter.mp (sub m)).2
    refine ⟨insert B A,insert_subset hB (sub.trans down.1),?_,?_⟩
    · intro C v D w n
      rcases mem_insert.mp v with rfl|vc <;> rcases mem_insert.mp w with rfl|wd
      · contradiction
      · rw [inter_comm]
        exact (f D wd).le
      · exact (f C vc).le.trans (l _ (down.1 (sub vc)))
      · exact s C vc D wd n
    · intro T m
      by_cases e : 12*(T ∩ B).card < B.card
      · obtain ⟨C,v,k⟩ := t T (mem_filter.mpr ⟨m,e⟩)
        exact ⟨C,mem_insert_of_mem v,k⟩
      · exact ⟨B,mem_insert_self ..,not_lt.mp e⟩

variable [Fintype I] {k : ℝ}

theorem per_ratio {r : ℝ} (s : Separate A)
    (g : ∀ B ∈ A, Shape P r B) (pos : 0 < k) (heavy : ∀ B ∈ A, k ≤ B.card) :
    k*A.card ≤ 2*(Fintype.card I:ℝ) := by
  let T : A → Finset I := Subtype.val
  have f (j : A) := g _ j.property
  unfold Shape at f
  choose a b c v using f
  have sp : Sparse T :=
    fun x y n => s _ x.property _ y.property (fun h => n (Subtype.ext h))
  have sig : realizes T (height P r) (affine (fun i => (P i).1) (fun i => (P i).2) a b c) :=
    fun i j => v j i
  simpa only [Fintype.card_coe] using packed sp sig pos (fun j => heavy _ j.property)

theorem many (s : Separate A) (g : ∀ B ∈ A, ∃ r ∈ S, Shape P r B)
    (pos : 0 < k) (heavy : ∀ B ∈ A, k ≤ B.card) :
    k*A.card ≤ S.card * (2*(Fintype.card I:ℝ)) := by
  choose! f u v using g
  let group := fun r => A.filter (fun B => f B = r)
  have a (r) (_ : r ∈ S) : k*(group r).card ≤ 2*(Fintype.card I:ℝ) := by
    have mem : group r ⊆ A := filter_subset ..
    apply per_ratio (P:=P) (r:=r) (fun C c D d => s C (mem c) D (mem d)) _ pos
      (fun B m => heavy B (mem m))
    intro B m
    rw [← (mem_filter.mp m).2]
    exact v B (mem m)
  have e : ∑ r ∈ S, (group r).card = A.card := by
    unfold group
    rw [sum_card_fiberwise_eq_card_filter,filter_true_of_mem (fun B h => u B h)]
  have b := sum_le_sum a
  rwa [← mul_sum,← Nat.cast_sum,e,sum_const,nsmul_eq_mul] at b

theorem compress {R : ℝ} (n : 0 < Fintype.card I) (rr : 0 < R)
    (heavy : ∀ B ∈ H, (Fintype.card I:ℝ)/R ≤ B.card)
    (g : ∀ B ∈ H, ∃ r ∈ S, Shape P r B) :
    ∃ A ⊆ H, Clusters H A ∧ (A.card:ℝ) ≤ 2*S.card*R := by
  obtain ⟨A,sub,s,t⟩ := representatives H
  have l : (0:ℝ) < Fintype.card I := by exact_mod_cast n
  have a := many s (fun B m => g B (sub m)) (div_pos l rr) (fun B m => heavy B (sub m))
  rw [div_mul_eq_mul_div,div_le_iff₀ rr] at a
  refine ⟨A,sub,t,le_of_mul_le_mul_left ?_ l⟩
  linarith only [a]

end EpsNets3D.Transversals.Ratios
