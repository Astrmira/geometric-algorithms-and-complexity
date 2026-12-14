module

public import EpsNetsAnalysis.Transversals.Remaining.PairGraph

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {S T : Graph I} {m : ℕ}

def Sparse (S : Graph I) (m : ℕ) : Prop :=
  ∀ T ⊆ S, T.Nonempty → T.card ≤ m → (m+1)*T.card < m*(vertices T).card

theorem Sparse.mono (h : Sparse S m) (sub : T ⊆ S) : Sparse T m :=
  fun _ u => h _ (u.trans sub)

-- 从一条边扩张，若不能走满 m 步，所有触及当前点集的边便已在其中。
theorem Sparse.leaf (h : Sparse S m) (p : 0 < m) (s : Simple S) (n : S.Nonempty) :
    ∃ v e, incident S v = {e} := by
  let B := (menus S m).filter (fun T => T.Nonempty ∧ (vertices T).card ≤ T.card+1)
  obtain ⟨e,me⟩ := n
  have b : B.Nonempty := by
    refine ⟨{e},mem_filter.mpr ⟨menu_spec.mpr ⟨singleton_subset_iff.mpr me,by rw [card_singleton]; omega⟩,
      singleton_nonempty _,?_⟩⟩
    simp [vertices,s e me]
  obtain ⟨T,mt,large⟩ := exists_max_image B card b
  obtain ⟨hT,q,tree⟩ := mem_filter.mp mt
  obtain ⟨sub,sz⟩ := menu_spec.mp hT
  have r := h T sub q sz
  have lt : T.card < m := by
    nlinarith only [r,Nat.mul_le_mul_left m tree]
  have closed : ∀ v ∈ vertices T, incident S v ⊆ incident T v := by
    intro v hv a ma
    obtain ⟨sa,va⟩ := inc.mp ma
    by_contra miss
    have na : a ∉ T := fun l => miss (inc.mpr ⟨l,va⟩)
    have g : insert a T ∈ B := by
      refine mem_filter.mpr ⟨menu_spec.mpr ⟨insert_subset sa sub,(card_insert_le _ _).trans lt⟩,
        insert_nonempty _ _,?_⟩
      rw [vert_add,card_insert_of_notMem na]
      have z := card_union_add_card_inter a (vertices T)
      have y := card_pos.mpr (show (a ∩ vertices T).Nonempty from ⟨v,mem_inter.mpr ⟨va,hv⟩⟩)
      have c := s a sa
      omega
    have k := large (insert a T) g
    rw [card_insert_of_notMem na] at k
    omega
  by_contra! bad
  have full : 2*(vertices T).card ≤ 2*T.card := by
    rw [← (s.mono sub).degree _ (Subset.refl _),mul_comm]
    apply le_trans _ (sum_le_sum (s:=vertices T) (f:=fun _ => 2) (g:=fun v => (incident T v).card) ?_)
    · simp
    intro v hv
    obtain ⟨a,ma,qv⟩ := verts.mp hv
    have g := card_pos.mpr (show (incident T v).Nonempty from ⟨a,inc.mpr ⟨ma,qv⟩⟩)
    by_contra! l
    obtain ⟨w,rw'⟩ := card_eq_one.mp (show (incident T v).card=1 by omega)
    exact bad v w ((Subset.antisymm (closed v hv) (inc_mono sub v)).trans rw')
  nlinarith only [r,Nat.mul_le_mul_left m (show (vertices T).card ≤ T.card by omega),
    Nat.zero_le T.card]

end
end EpsNets3D.Transversals.Stars
