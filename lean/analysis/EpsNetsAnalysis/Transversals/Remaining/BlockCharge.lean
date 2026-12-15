module

public import EpsNetsAnalysis.Transversals.Remaining.Outside

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {U S T K : Graph I} {m n : ℕ} {ok : Graph I → Prop}

theorem quality_two (n : ℕ) : quality 2 n = n+1 := by
  induction n <;> simp_all [quality]

theorem match_compare (s : Simple U) (k : Stable U (width 2 m) (PairOK U) K) (r : PairOK U T) :
    m*T.card ≤ (m+1)*K.card := by
  have a := (matching_family s).compare (n:=m) (by decide) k r r.1
  change quality 2 m * (2*T.card) ≤ quality 2 m * (2*K.card) + K.card at a
  rw [quality_two] at a
  nlinarith only [a,Nat.zero_le K.card,Nat.zero_le T.card]

theorem Fit.bill (h : Fit ok U) (p : 0 < m) (k : Stable U m (packed ok m) K)
    (a : Stable (eligible ok U K) (width 2 m) (PairOK (eligible ok U K)) S)
    (tu : T ⊆ U) (r : ok T) (d : ∀ v, (incident T v).card ≤ 4) :
    m*T.card ≤ 4*(m+1)*(K ∪ S).card := by
  have q := h.residual k r tu
  have f : eligible ok U K ⊆ U := (filter_subset _ _).trans (outside_sub _ _)
  have su : S ⊆ outside U K := a.sub.trans (filter_subset _ _)
  have ds := (outside_dis U K).mono_right (vert_mono su)
  obtain ⟨A,o,z,t⟩ := q.many p (h.simple.mono ((outside_sub _ _).trans tu))
    (fun v => (card_le_card (inc_mono (outside_sub _ _) v)).trans (d v))
  have incA : A ⊆ eligible ok U K := by
    intro e me
    obtain ⟨u,x⟩ := mem_filter.mp (o me)
    exact mem_filter.mpr ⟨mem_filter.mpr ⟨tu u,x⟩,h.down r (singleton_subset_iff.mpr u)⟩
  have b := match_compare (h.simple.mono f) a ⟨incA,z⟩
  rw [card_union_of_disjoint ((h.simple.mono k.sub).apart ds)]
  nlinarith only [Nat.mul_le_mul_left m (outside_loss (K:=K) d),Nat.mul_le_mul_left m t,b,
    k.valid.2]

def pack (ok : Graph I → Prop) (U : Graph I) (m : ℕ) := run U m (packed ok m) ∅ U.card
def pairing (U : Graph I) (m : ℕ) := run U (width 2 m) (PairOK U) ∅ U.card
def pieces (ok : Graph I → Prop) (U : Graph I) (m : ℕ) :=
  pack ok U m ∪ pairing (eligible ok U (pack ok U m)) m

theorem Fit.pieces (h : Fit ok U) (p : 0 < m) :
    Stars.pieces ok U m ⊆ U ∧ ok (Stars.pieces ok U m) ∧
    ∀ T ⊆ U, ok T → (∀ v, (incident T v).card ≤ 4) →
      m*T.card ≤ 4*(m+1)*(Stars.pieces ok U m).card := by
  let V := eligible ok U (pack ok U m)
  have k : Stable U m (packed ok m) (pack ok U m) :=
    termination _ _ ⟨h.nil,by simp [vertices]⟩
  have a : Stable V (width 2 m) (PairOK V) (pairing V m) :=
    termination _ _ ⟨empty_subset _,fun _ => (card_le_card (inc_sub _ _)).trans (by simp)⟩
  have s : pairing V m ⊆ outside U (pack ok U m) := a.sub.trans (filter_subset _ _)
  exact ⟨union_subset k.sub (s.trans (outside_sub _ _)),
    h.join k.valid.1 (h.matching a.valid) ((outside_dis _ _).mono_right (vert_mono s)),
    fun _ => h.bill p k a⟩

end
end EpsNets3D.Transversals.Stars
